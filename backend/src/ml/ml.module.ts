import { Module } from '@nestjs/common';
import { MlService } from './ml.service.js';

@Module({
  providers: [MlService]
})
export class MlModule {}
