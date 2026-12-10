
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pet } from './entities/pet.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Pet])],
  exports: [TypeOrmModule],
})
export class PetsModule {}
