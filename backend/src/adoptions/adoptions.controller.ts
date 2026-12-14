
import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Param,
  Req,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import type { Request } from 'express';

import { AdoptionsService } from './adoptions.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { UserRole } from '../users/entities/user.entity.js';
import { CreateAdoptionDto } from './dto/create-adoption.dto.js';
import { ReviewAdoptionDto } from './dto/review-adoption.dto.js';

interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
    email: string;
    role: string;
  };
}

@Controller('adoptions')
@UseGuards(JwtAuthGuard)
export class AdoptionsController {
  constructor(private readonly adoptionsService: AdoptionsService) {}

  // 1. Submit adoption application
  @Post()
  create(
    @Req() req: AuthenticatedRequest,
    @Body() body: CreateAdoptionDto,
  ) {
    return this.adoptionsService.create(
      req.user.userId,
      body,
    );
  }

  // 2. View logged-in user's applications
  @Get('my-applications')
  findMyApplications(@Req() req: AuthenticatedRequest) {
    return this.adoptionsService.findMyApplications(
      req.user.userId,
    );
  }

  // 3. View application details
  @Get(':id')
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.adoptionsService.findOne(
      id,
      req.user.userId,
      req.user.role === UserRole.ADMIN,
    );
  }

  // 4. Admin or Shelter view applications
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SHELTER)
  @Get()
  findAll(@Req() req: AuthenticatedRequest) {
    return this.adoptionsService.findAll(
      req.user.userId,
      req.user.role === UserRole.ADMIN,
    );
  }

  // 5. Admin or Shelter approve/reject application
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SHELTER)
  @Patch(':id/review')
  review(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: ReviewAdoptionDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.adoptionsService.review(
      id,
      body,
      req.user.userId,
      req.user.role === UserRole.ADMIN,
    );
  }
}
