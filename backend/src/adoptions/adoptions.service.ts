
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import {
  Adoption,
  AdoptionStatus,
} from './entities/adoption.entity.js';

import {
  Pet,
  AdoptionStatus as PetAdoptionStatus,
} from '../pets/entities/pet.entity.js';

import { CreateAdoptionDto } from './dto/create-adoption.dto.js';
import { ReviewAdoptionDto } from './dto/review-adoption.dto.js';

@Injectable()
export class AdoptionsService {
  constructor(
    @InjectRepository(Adoption)
    private readonly adoptionRepository: Repository<Adoption>,

    @InjectRepository(Pet)
    private readonly petRepository: Repository<Pet>,

    private readonly dataSource: DataSource,
  ) {}

  // Submit adoption application
  async create(
    userId: string,
    adoptionData: CreateAdoptionDto,
  ): Promise<Adoption> {
    const pet = await this.petRepository.findOne({
      where: { id: adoptionData.petId },
    });

    if (!pet) {
      throw new NotFoundException('Pet not found');
    }

    if (pet.adoptionStatus !== PetAdoptionStatus.AVAILABLE) {
      throw new BadRequestException(
        'This pet is not available for adoption',
      );
    }

    const existingApplication =
      await this.adoptionRepository.findOne({
        where: {
          userId,
          petId: adoptionData.petId,
          status: AdoptionStatus.PENDING,
        },
      });

    if (existingApplication) {
      throw new BadRequestException(
        'You already have a pending application for this pet',
      );
    }

    const adoption = this.adoptionRepository.create({
      ...adoptionData,
      userId,
      status: AdoptionStatus.PENDING,
    });

    return this.adoptionRepository.save(adoption);
  }

  // Get logged-in user's applications
  async findMyApplications(
    userId: string,
  ): Promise<Adoption[]> {
    return this.adoptionRepository.find({
      where: { userId },
      relations: { user: true, pet: true },
      order: { createdAt: 'DESC' },
    });
  }

  // Get one application
  async findOne(
    id: string,
    userId: string,
    isAdmin: boolean,
  ): Promise<Adoption> {
    const adoption = await this.adoptionRepository.findOne({
      where: { id },
      relations: { user: true, pet: true },
    });

    if (!adoption) {
      throw new NotFoundException(
        'Adoption application not found',
      );
    }

    if (!isAdmin && adoption.userId !== userId) {
      throw new ForbiddenException(
        'You cannot access this application',
      );
    }

    return adoption;
  }

  // Get all applications (Admin sees all; Shelter sees applications for its own pets)
  async findAll(
    userId?: string,
    isAdmin = true,
  ): Promise<Adoption[]> {
    if (isAdmin || !userId) {
      return this.adoptionRepository.find({
        relations: { user: true, pet: true },
        order: { createdAt: 'DESC' },
      });
    }

    return this.adoptionRepository
      .createQueryBuilder('adoption')
      .leftJoinAndSelect('adoption.user', 'user')
      .leftJoinAndSelect('adoption.pet', 'pet')
      .leftJoin('pet.owner', 'owner')
      .where('owner.id = :userId', { userId })
      .orderBy('adoption.createdAt', 'DESC')
      .getMany();
  }

  // Admin or Shelter approve or reject application
  async review(
    id: string,
    reviewData: ReviewAdoptionDto,
    userId?: string,
    isAdmin = true,
  ): Promise<Adoption> {
    return this.dataSource.transaction(
      async (manager) => {
        const adoptionRepo = manager.getRepository(Adoption);
        const petRepo = manager.getRepository(Pet);

        const adoption = await adoptionRepo.findOne({
          where: { id },
          relations: { pet: true },
        });

        if (!adoption) {
          throw new NotFoundException(
            'Adoption application not found',
          );
        }

        if (adoption.status !== AdoptionStatus.PENDING) {
          throw new BadRequestException(
            'This application has already been reviewed',
          );
        }

        const pet = await petRepo.findOne({
          where: { id: adoption.petId },
          relations: { owner: true },
        });

        if (!pet) {
          throw new NotFoundException('Pet not found');
        }

        if (!isAdmin && pet.owner?.id !== userId) {
          throw new ForbiddenException(
            'You can only review applications for your own pets',
          );
        }

        if (
          reviewData.status === AdoptionStatus.APPROVED
        ) {
          if (
            pet.adoptionStatus !== PetAdoptionStatus.AVAILABLE
          ) {
            throw new BadRequestException(
              'This pet is no longer available',
            );
          }

          pet.adoptionStatus = PetAdoptionStatus.ADOPTED;

          await adoptionRepo.update(
            {
              petId: adoption.petId,
              status: AdoptionStatus.PENDING,
            },
            {
              status: AdoptionStatus.REJECTED,
              adminNote: 'Pet adopted through another application',
              reviewedAt: new Date(),
            },
          );
        }

        if (
          reviewData.status === AdoptionStatus.REJECTED
        ) {
          // Other pending applications remain pending.
        }

        adoption.status = reviewData.status;
        adoption.adminNote = reviewData.adminNote ?? null;
        adoption.reviewedAt = new Date();

        if (
          reviewData.status === AdoptionStatus.APPROVED
        ) {
          await petRepo.save(pet);
        }

        return adoptionRepo.save(adoption);
      },
    );
  }
}
