import { Module } from '@nestjs/common';
import { AdminsService } from './admins.service.js';
import { AdminsController } from './admins.controller.js';
import { AdminEntity } from './entities/admin.entity.js'
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([AdminEntity])],
  controllers: [AdminsController],
  providers: [AdminsService],
  exports: [AdminsService]
})
export class AdminsModule {}
