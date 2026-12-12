
import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsInt,
  Min,
  Max,
  IsOptional,
  IsBoolean,
  IsUrl,
  MaxLength,
} from 'class-validator';

import {
  PetSpecies,
  PetGender,
  PetSize,
} from '../entities/pet.entity.js';

export class CreatePetDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @IsEnum(PetSpecies)
  species: PetSpecies;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  breed: string;

  @IsInt()
  @Min(0)
  @Max(30)
  age: number;

  @IsEnum(PetGender)
  gender: PetGender;

  @IsEnum(PetSize)
  size: PetSize;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  location: string;

  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @IsOptional()
  @IsString()
  healthStatus?: string;

  @IsOptional()
  @IsBoolean()
  vaccinated?: boolean;
}
