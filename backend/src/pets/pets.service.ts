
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

@Injectable()
export class PetsService {
  constructor(
    @InjectRepository(Pet)
    private readonly petRepository: Repository<Pet>,
  ) {}

  // Get all pets
  async findAll(): Promise<Pet[]> {
    return this.petRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });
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
  ): Promise<Pet> {
    const pet = await this.petRepository.findOne({
      where: { id },
      relations: { owner: true },
    });

    if (!pet) {
      throw new NotFoundException('Pet not found');
    }

    if (pet.owner.id !== userId) {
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
  ): Promise<void> {
    const pet = await this.petRepository.findOne({
      where: { id },
      relations: { owner: true },
    });

    if (!pet) {
      throw new NotFoundException('Pet not found');
    }

    if (pet.owner.id !== userId) {
      throw new ForbiddenException(
        'You cannot delete this pet',
      );
    }

    await this.petRepository.remove(pet);
  }
}
