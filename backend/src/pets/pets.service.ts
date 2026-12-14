
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Pet } from './entities/pet.entity.js';
import { User } from '../users/entities/user.entity.js';

import { CreatePetDto } from './dto/create-pet.dto.js';
import { UpdatePetDto } from './dto/update-pet.dto.js';
import { QueryPetDto } from './dto/query-pet.dto.js';

@Injectable()
export class PetsService {
  constructor(
    @InjectRepository(Pet)
    private readonly petRepository: Repository<Pet>,
  ) {}

  // Get all pets with optional filtering, search, and pagination
  async findAll(query: QueryPetDto = {}): Promise<{
    data: Pet[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const qb = this.petRepository.createQueryBuilder('pet');

    if (query.species) {
      qb.andWhere('pet.species = :species', { species: query.species });
    }

    if (query.gender) {
      qb.andWhere('pet.gender = :gender', { gender: query.gender });
    }

    if (query.size) {
      qb.andWhere('pet.size = :size', { size: query.size });
    }

    if (query.adoptionStatus) {
      qb.andWhere('pet.adoptionStatus = :adoptionStatus', {
        adoptionStatus: query.adoptionStatus,
      });
    }

    if (query.search?.trim()) {
      const search = `%${query.search.trim()}%`;
      qb.andWhere(
        '(pet.name ILIKE :search OR pet.breed ILIKE :search OR pet.location ILIKE :search OR pet.description ILIKE :search)',
        { search },
      );
    }

    qb.orderBy('pet.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [data, total] = await qb.getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  // Get one pet by ID
  async findOne(id: string): Promise<Pet> {
    const pet = await this.petRepository.findOne({
      where: { id },
    });

    if (!pet) {
      throw new NotFoundException('Pet not found');
    }

    return pet;
  }

  // Create a new pet
  async create(
    petData: CreatePetDto,
    ownerId: string,
  ): Promise<Pet> {
    const pet = this.petRepository.create({
      ...petData,
      owner: { id: ownerId } as User,
    });

    return this.petRepository.save(pet);
  }

  // Update an existing pet
  async update(
    id: string,
    petData: UpdatePetDto,
    userId: string,
    isAdmin = false,
  ): Promise<Pet> {
    const pet = await this.petRepository.findOne({
      where: { id },
      relations: { owner: true },
    });

    if (!pet) {
      throw new NotFoundException('Pet not found');
    }

    if (!isAdmin && pet.owner?.id !== userId) {
      throw new ForbiddenException(
        'You cannot update this pet',
      );
    }

    Object.assign(pet, petData);

    return this.petRepository.save(pet);
  }

  // Delete a pet
  async remove(
    id: string,
    userId: string,
    isAdmin = false,
  ): Promise<void> {
    const pet = await this.petRepository.findOne({
      where: { id },
      relations: { owner: true },
    });

    if (!pet) {
      throw new NotFoundException('Pet not found');
    }

    if (!isAdmin && pet.owner?.id !== userId) {
      throw new ForbiddenException(
        'You cannot delete this pet',
      );
    }

    await this.petRepository.remove(pet);
  }
}
