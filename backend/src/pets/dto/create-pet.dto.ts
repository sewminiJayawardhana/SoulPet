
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
  PetLevel,
  ExperienceLevel,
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

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(360)
  ageMonths?: number;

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
  @IsUrl({ require_tld: false })
  imageUrl?: string;

  @IsOptional()
  @IsString()
  healthStatus?: string;

  @IsOptional()
  @IsBoolean()
  vaccinated?: boolean;

  @IsOptional()
  @IsBoolean()
  neutered?: boolean;

  @IsOptional()
  @IsBoolean()
  houseTrained?: boolean;

  @IsOptional()
  @IsBoolean()
  apartmentFriendly?: boolean;

  @IsOptional()
  @IsBoolean()
  goodWithChildren?: boolean | null;

  @IsOptional()
  @IsBoolean()
  goodWithDogs?: boolean | null;

  @IsOptional()
  @IsBoolean()
  goodWithCats?: boolean | null;

  @IsOptional()
  @IsEnum(PetLevel)
  energyLevel?: PetLevel;

  @IsOptional()
  @IsEnum(PetLevel)
  careLevel?: PetLevel;

  @IsOptional()
  @IsEnum(ExperienceLevel)
  experienceRequired?: ExperienceLevel;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  shelterName?: string;
}
