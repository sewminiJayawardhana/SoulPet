
import {
  Injectable,
  ServiceUnavailableException,
  BadGatewayException,
} from '@nestjs/common';

import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

import { RecommendationDto } from './dto/recommendation.dto.js';

@Injectable()
export class MlService {
  private readonly mlServiceUrl =
    process.env.ML_SERVICE_URL || 'http://localhost:8000';

  constructor(private readonly httpService: HttpService) {}

  async getRecommendations(preferences: RecommendationDto) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.mlServiceUrl}/recommend`,
          preferences,
        ),
      );

      return response.data;
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.includes('timeout')
      ) {
        throw new ServiceUnavailableException(
          'ML recommendation service timed out.',
        );
      }

      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'ECONNREFUSED'
      ) {
        throw new ServiceUnavailableException(
          'ML recommendation service is unavailable. Please try again later.',
        );
      }

      throw new BadGatewayException(
        'Failed to get recommendations from ML service.',
      );
    }
  }
}
