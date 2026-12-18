
import {
  Body,
  Controller,
  Post,
} from '@nestjs/common';

import { MlService } from './ml.service.js';
import { RecommendationDto } from './dto/recommendation.dto.js';

@Controller('ml')
export class MlController {
  constructor(private readonly mlService: MlService) {}

  @Post('recommend')
  async getRecommendations(
    @Body() preferences: RecommendationDto,
  ) {
    return this.mlService.getRecommendations(preferences);
  }
}
