import { Module } from '@nestjs/common';
import { SeedService } from './seed/seed.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminEntity } from '../admins/entities/admin.entity.js';
import { PasswordHasher } from '@nestjs/authentication';


@Module({
  imports:[TypeOrmModule.forFeature([AdminEntity])],
  providers: [SeedService],
  exports:[SeedService]
})
export class SeedModule {}
