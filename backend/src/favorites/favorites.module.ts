import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Favorite } from './entities/favorite.entity.js';
import { Pet } from '../pets/entities/pet.entity.js';
import { FavoritesController } from './favorites.controller.js';
import { FavoritesService } from './favorites.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Favorite, Pet])],
  controllers: [FavoritesController],
  providers: [FavoritesService],
  exports: [TypeOrmModule, FavoritesService],
})
export class FavoritesModule {} 