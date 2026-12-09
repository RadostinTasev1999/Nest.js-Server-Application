import { Module } from '@nestjs/common';
import { QuotedestinationService } from './quotedestination.service.js';
import { QuotedestinationController } from './quotedestination.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuotedestinationEntity } from './entities/quotedestination.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([QuotedestinationEntity])],
  controllers: [QuotedestinationController],
  providers: [QuotedestinationService],
})
export class QuotedestinationModule {}
