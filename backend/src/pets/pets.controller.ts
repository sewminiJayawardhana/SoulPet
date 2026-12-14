
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
  ParseUUIDPipe,
} from '@nestjs/common';

import { PetsService } from './pets.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { UserRole } from '../users/entities/user.entity.js';

import { CreatePetDto } from './dto/create-pet.dto.js';
import { UpdatePetDto } from './dto/update-pet.dto.js';
import { QueryPetDto } from './dto/query-pet.dto.js';

type AuthenticatedRequest = {
  user: {
    userId: string;
    email: string;
    role: string;
  };
};

@Controller('pets')
export class PetsController {
  constructor(
    private readonly petsService: PetsService,
  ) {}

  // Create a new pet (Login required)
  @Post()
  @UseGuards(JwtAuthGuard)
  create(
    @Body() createPetDto: CreatePetDto,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.petsService.create(
      createPetDto,
      req.user.userId,
    );
  }

  // Get all pets (Public)
  @Get()
  findAll(@Query() query: QueryPetDto) {
    return this.petsService.findAll(query);
  }

  // Get a single pet (Public)
  @Get(':id')
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.petsService.findOne(id);
  }

  // Update a pet (Login required)
  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updatePetDto: UpdatePetDto,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.petsService.update(
      id,
      updatePetDto,
      req.user.userId,
      req.user.role === UserRole.ADMIN,
    );
  }

  // Delete a pet (Login required)
  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(
    @Param('id', ParseUUIDPipe) id: string,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.petsService.remove(
      id,
      req.user.userId,
      req.user.role === UserRole.ADMIN,
    );
  }
}
