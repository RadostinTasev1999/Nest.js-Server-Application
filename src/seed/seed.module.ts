import { Module } from '@nestjs/common';
import { SeedService } from './seed/seed.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminEntity } from '../admins/entities/admin.entity.js';
import { PasswordHasher } from '@nestjs/authentication';
import { ZipEntity } from '../zips/entities/zip.entity.js';


@Module({
  imports:[TypeOrmModule.forFeature([AdminEntity, ZipEntity])],
  providers: [SeedService,PasswordHasher],
  exports:[SeedService]
})
export class SeedModule {}
