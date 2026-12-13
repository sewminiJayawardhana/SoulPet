
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  type Relation,
} from 'typeorm';
import { Adoption } from '../../adoptions/entities/adoption.entity.js';
import { Favorite } from '../../favorites/entities/favorite.entity.js';
import { Report } from '../../reports/entities/report.entity.js';
import { Pet } from '../../pets/entities/pet.entity.js';

export enum UserRole {
  ADOPTER = 'adopter',
  SHELTER = 'shelter',
  ADMIN = 'admin',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  fullName: string;

  @Column({ unique: true, length: 150 })
  email: string;

  @Column({ select: false })
  password: string;

  @Column({ nullable: true, length: 20 })
  phone: string;

  @Column({ nullable: true })
  profileImage: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.ADOPTER,
  })
  role: UserRole;

  @Column({ type: 'varchar', nullable: true, length: 150 })
  shelterName: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Favorite, (favorite) => favorite.user)
  favorites: Relation<Favorite[]>;

  @OneToMany(() => Report, (report) => report.user)
  reports: Relation<Report[]>;

  @OneToMany(() => Adoption, (adoption) => adoption.user)
  adoptions: Relation<Adoption[]>;

  @OneToMany(() => Pet, (pet) => pet.owner)
  pets: Relation<Pet[]>;
}

