
import {
  IsEnum,
  IsOptional,
  IsString,
} from 'class-validator';

import { AdoptionStatus } from '../entities/adoption.entity.js';

export class ReviewAdoptionDto {
  @IsEnum(AdoptionStatus)
  status: AdoptionStatus;

  @IsOptional()
  @IsString()
  adminNote?: string;
}
