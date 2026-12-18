
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class RecommendationDto {
  @IsOptional()
  @IsIn(['Dog', 'Cat', 'Any'])
  species?: string = 'Any';

  @IsOptional()
  @IsString()
  breed?: string = 'Any';

  @IsOptional()
  @IsIn(['Small', 'Medium', 'Large'])
  size?: string = 'Medium';

  @IsOptional()
  @IsIn(['Low', 'Medium', 'High'])
  energy_level?: string = 'Medium';

  @IsOptional()
  @IsString()
  temperament?: string = 'Friendly';

  @IsOptional()
  @IsIn(['Apartment', 'House', 'House with Yard'])
  suitable_environment?: string = 'Apartment';

  @IsOptional()
  @IsIn(['Beginner', 'Some Experience', 'Experienced'])
  owner_experience_required?: string = 'Beginner';

  @IsOptional()
  @IsIn(['Low', 'Medium', 'High'])
  grooming_needs?: string = 'Medium';

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(360)
  age_months?: number = 60;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(600)
  daily_exercise_minutes?: number = 45;

  @IsOptional()
  @IsBoolean()
  good_with_children?: boolean = false;

  @IsOptional()
  @IsBoolean()
  good_with_other_pets?: boolean = false;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(20)
  top_n?: number = 5;
}
