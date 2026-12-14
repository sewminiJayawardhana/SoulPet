
import { mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { randomUUID } from 'node:crypto';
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
  UseInterceptors,
  UploadedFile,
  BadRequestException,
  Request,
  ParseUUIDPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import type { Request as ExpressRequest } from 'express';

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

const PET_UPLOAD_DIR = join(process.cwd(), 'uploads', 'pets');

type UploadedPetImage = {
  filename: string;
  mimetype: string;
  size: number;
};

@Controller('pets')
export class PetsController {
  constructor(
    private readonly petsService: PetsService,
  ) {}

  // Upload pet image (Login required)
  @Post('upload-image')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (_req, _file, callback) => {
          mkdirSync(PET_UPLOAD_DIR, { recursive: true });
          callback(null, PET_UPLOAD_DIR);
        },
        filename: (_req, file, callback) => {
          const ext = extname(file.originalname).toLowerCase() || '.jpg';
          callback(null, `${randomUUID()}${ext}`);
        },
      }),
      limits: {
        fileSize: 5 * 1024 * 1024,
      },
      fileFilter: (_req, file, callback) => {
        if (!/^image\/(jpeg|jpg|png|webp|gif)$/.test(file.mimetype)) {
          callback(
            new BadRequestException(
              'Only JPG, PNG, WEBP, and GIF images are allowed',
            ),
            false,
          );
          return;
        }
        callback(null, true);
      },
    }),
  )
  uploadImage(
    @UploadedFile() file: UploadedPetImage | undefined,
    @Request() req: ExpressRequest,
  ) {
    if (!file) {
      throw new BadRequestException('Image file is required');
    }

    const host = req.get('host');
    const imageUrl = host
      ? `${req.protocol}://${host}/uploads/pets/${file.filename}`
      : `/uploads/pets/${file.filename}`;

    return { imageUrl };
  }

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
