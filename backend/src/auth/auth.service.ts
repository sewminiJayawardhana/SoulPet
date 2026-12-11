
import {
  Injectable,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from '../users/entities/user.entity.js';
import { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async register(registerDto: RegisterDto) {
    const { fullName, email, password, phone } = registerDto;

    // Check whether email already exists
    const existingUser = await this.userRepository.findOne({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = this.userRepository.create({
      fullName,
      email,
      password: hashedPassword,
      phone,
    });

    // Save user in database
    const savedUser = await this.userRepository.save(newUser);

    // Return user details without password
    const { password: _, ...userData } = savedUser;

    return {
      message: 'User registered successfully',
      user: userData,
    };
  }
}
