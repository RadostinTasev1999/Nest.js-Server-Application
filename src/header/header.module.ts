import { Module } from '@nestjs/common';
import { HeaderService } from './header.service.js';
import { HeaderController } from './header.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Header } from './entities/header.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Header])],
  controllers: [HeaderController],
  providers: [HeaderService],
})
export class HeaderModule {}
