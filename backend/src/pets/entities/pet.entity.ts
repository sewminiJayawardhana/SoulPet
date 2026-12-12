
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
  type Relation,
} from 'typeorm';

import { Favorite } from '../../favorites/entities/favorite.entity.js';
import { Report } from '../../reports/entities/report.entity.js';
import { Adoption } from '../../adoptions/entities/adoption.entity.js';
import { User } from '../../users/entities/user.entity.js';

export enum PetSpecies {
  DOG = 'dog',
  CAT = 'cat',
}

export enum PetGender {
  MALE = 'male',
  FEMALE = 'female',
}

export enum PetSize {
  SMALL = 'small',
  MEDIUM = 'medium',
  LARGE = 'large',
}

export enum AdoptionStatus {
  AVAILABLE = 'available',
  PENDING = 'pending',
  ADOPTED = 'adopted',
}

@Entity('pets')
export class Pet {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  name: string;

  @Column({
    type: 'enum',
    enum: PetSpecies,
  })
  species: PetSpecies;

  @Column({ length: 100 })
  breed: string;

  @Column({ type: 'int' })
  age: number;

  @Column({
    type: 'enum',
    enum: PetGender,
  })
  gender: PetGender;

  @Column({
    type: 'enum',
    enum: PetSize,
  })
  size: PetSize;

  @Column({ type: 'text' })
  description: string;

  @Column({ length: 150 })
  location: string;

  @Column({ nullable: true })
  imageUrl: string;

  @Column({ type: 'text', nullable: true })
  healthStatus: string;

  @Column({ default: false })
  vaccinated: boolean;

  @Column({
    type: 'enum',
    enum: AdoptionStatus,
    default: AdoptionStatus.AVAILABLE,
  })
  adoptionStatus: AdoptionStatus;

  @ManyToOne(() => User, (user) => user.pets, {
    nullable: false,
  })
  @JoinColumn({ name: 'ownerId' })
  owner: Relation<User>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Favorite, (favorite) => favorite.pet)
  favorites: Relation<Favorite[]>;

  @OneToMany(() => Report, (report) => report.pet)
  reports: Relation<Report[]>;

  @OneToMany(() => Adoption, (adoption) => adoption.pet)
  adoptions: Relation<Adoption[]>;
}
