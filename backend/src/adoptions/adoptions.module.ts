
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Adoption } from './entities/adoption.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Adoption])],
  exports: [TypeOrmModule],
})
export class AdoptionsModule {}
