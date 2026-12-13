
import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

import { User, UserRole } from '../users/entities/user.entity.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const {
      fullName,
      email,
      password,
      phone,
      role = UserRole.ADOPTER,
      shelterName,
    } = registerDto;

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
      role,
      shelterName: role === UserRole.SHELTER ? (shelterName?.trim() || null) : null,
    });

    // Save user in database
    const savedUser = await this.userRepository.save(newUser);

    // Return user details without password
    const { password: _, ...userData } = savedUser;

    // Generate JWT token so auth response matches login
    const accessToken = await this.jwtService.signAsync({
      sub: savedUser.id,
      email: savedUser.email,
      role: savedUser.role,
    });

    return {
      message: 'User registered successfully',
      access_token: accessToken,
      user: userData,
    };
  }


async login(loginDto: LoginDto) {
  const { email, password } = loginDto;

  // Find user and include the hidden password column
  const user = await this.userRepository
    .createQueryBuilder('user')
    .addSelect('user.password')
    .where('user.email = :email', { email })
    .getOne();

  // Check whether user exists
  if (!user) {
    throw new UnauthorizedException('Invalid email or password');
  }

  // Compare entered password with hashed password
  const isPasswordValid = await bcrypt.compare(
    password,
    user.password,
  );

  if (!isPasswordValid) {
    throw new UnauthorizedException('Invalid email or password');
  }

  // Remove password before returning user data
  const { password: _, ...userData } = user;
  
  //Generate JWT token
  const accessToken = await this.jwtService.signAsync({
  sub: user.id,
  email: user.email,
  role: user.role,
});

  return {
    message: 'Login successful',
    access_token: accessToken,
    user: userData,
  };
}

}


