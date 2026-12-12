import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Report, ReportStatus } from './entities/report.entity.js';
import { Pet } from '../pets/entities/pet.entity.js';
import { CreateReportDto } from './dto/create-report.dto.js';
import { UpdateReportStatusDto } from './dto/update-report-status.dto.js';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Report)
    private readonly reportRepository: Repository<Report>,

    @InjectRepository(Pet)
    private readonly petRepository: Repository<Pet>,
  ) {}

  async create(
    userId: string,
    createReportDto: CreateReportDto,
  ): Promise<Report> {
    if (createReportDto.petId) {
      const pet = await this.petRepository.findOne({
        where: { id: createReportDto.petId },
      });

      if (!pet) {
        throw new NotFoundException('Pet not found');
      }
    }

    const report = this.reportRepository.create({
      userId,
      petId: createReportDto.petId ?? null,
      reason: createReportDto.reason,
      description: createReportDto.description,
      status: ReportStatus.PENDING,
    });

    return this.reportRepository.save(report);
  }

  async findMyReports(userId: string): Promise<Report[]> {
    return this.reportRepository.find({
      where: { userId },
      relations: { pet: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findAll(): Promise<Report[]> {
    return this.reportRepository.find({
      relations: { user: true, pet: true },
      order: { createdAt: 'DESC' },
    });
  }

  async updateStatus(
    id: string,
    updateReportStatusDto: UpdateReportStatusDto,
  ): Promise<Report> {
    const report = await this.reportRepository.findOne({
      where: { id },
    });

    if (!report) {
      throw new NotFoundException('Report not found');
    }

    report.status = updateReportStatusDto.status;
    return this.reportRepository.save(report);
  }
}
