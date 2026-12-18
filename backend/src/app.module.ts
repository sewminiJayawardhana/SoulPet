
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module.js';
import { PetsModule } from './pets/pets.module.js';
import { AdoptionsModule } from './adoptions/adoptions.module.js';
import { FavoritesModule } from './favorites/favorites.module.js';
import { ReportsModule } from './reports/reports.module.js';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { MlModule } from './ml/ml.module.js';

@Module({
  imports: [
    // Environment Configuration
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // PostgreSQL Database Configuration
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],

      useFactory: (configService: ConfigService) => ({
        type: 'postgres',

        host: configService.get<string>('DB_HOST'),
        port: Number(configService.get<string>('DB_PORT')),

        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),

        autoLoadEntities: true,

        // Development only
        synchronize: true,
      }),
    }),
      UsersModule,  PetsModule, AdoptionsModule,  FavoritesModule,ReportsModule, AuthModule, MlModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
