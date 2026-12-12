import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Req,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import type { Request } from 'express';

import { FavoritesService } from './favorites.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
    email: string;
    role: string;
  };
}

@Controller('favorites')
@UseGuards(JwtAuthGuard)
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Get()
  findAll(@Req() req: AuthenticatedRequest) {
    return this.favoritesService.findAllByUser(req.user.userId);
  }

  @Post(':petId')
  add(
    @Req() req: AuthenticatedRequest,
    @Param('petId', ParseUUIDPipe) petId: string,
  ) {
    return this.favoritesService.add(req.user.userId, petId);
  }

  @Delete(':petId')
  remove(
    @Req() req: AuthenticatedRequest,
    @Param('petId', ParseUUIDPipe) petId: string,
  ) {
    return this.favoritesService.remove(req.user.userId, petId);
  }
}
