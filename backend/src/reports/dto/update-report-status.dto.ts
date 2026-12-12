import { IsEnum } from 'class-validator';
import { ReportStatus } from '../entities/report.entity.js';

export class UpdateReportStatusDto {
  @IsEnum(ReportStatus)
  status: ReportStatus;
}
