
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Adoption } from './entities/adoption.entity.js';
import { Pet } from '../pets/entities/pet.entity.js';

import { AdoptionsService } from './adoptions.service.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Adoption,
      Pet,
    ]),
  ],
  providers: [AdoptionsService],
  exports: [AdoptionsService],
})
export class AdoptionsModule {}
