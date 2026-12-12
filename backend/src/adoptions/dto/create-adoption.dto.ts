
import {
  IsString,
  IsNotEmpty,
  IsBoolean,
  IsOptional,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateAdoptionDto {
  @IsString()
  @IsNotEmpty()
  petId: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  phone: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  housingType: string;

  @IsBoolean()
  hasOtherPets: boolean;

  @IsOptional()
  @IsString()
  petExperience?: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  reason: string;
}
