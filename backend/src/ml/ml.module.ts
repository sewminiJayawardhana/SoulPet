
import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';

import { MlService } from './ml.service.js';

@Module({
  imports: [
    HttpModule.register({
      timeout: 5000,
      maxRedirects: 5,
    }),
  ],
  providers: [MlService],
  exports: [MlService],
})
export class MlModule {}
