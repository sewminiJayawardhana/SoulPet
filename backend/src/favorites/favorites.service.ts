import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Favorite } from './entities/favorite.entity.js';
import { Pet } from '../pets/entities/pet.entity.js';

@Injectable()
export class FavoritesService {
  constructor(
    @InjectRepository(Favorite)
    private readonly favoriteRepository: Repository<Favorite>,

    @InjectRepository(Pet)
    private readonly petRepository: Repository<Pet>,
  ) {}

  async add(userId: string, petId: string): Promise<Favorite> {
    const pet = await this.petRepository.findOne({
      where: { id: petId },
    });

    if (!pet) {
      throw new NotFoundException('Pet not found');
    }

    const existingFavorite = await this.favoriteRepository.findOne({
      where: { userId, petId },
    });

    if (existingFavorite) {
      throw new ConflictException('Pet is already in your favorites');
    }

    const favorite = this.favoriteRepository.create({
      userId,
      petId,
    });

    return this.favoriteRepository.save(favorite);
  }

  async remove(
    userId: string,
    petId: string,
  ): Promise<{ message: string }> {
    const result = await this.favoriteRepository.delete({
      userId,
      petId,
    });

    if (result.affected === 0) {
      throw new NotFoundException('Favorite not found');
    }

    return { message: 'Pet removed from favorites' };
  }

  async findAllByUser(userId: string): Promise<Favorite[]> {
    return this.favoriteRepository.find({
      where: { userId },
      relations: { pet: true },
      order: { createdAt: 'DESC' },
    });
  }
}
