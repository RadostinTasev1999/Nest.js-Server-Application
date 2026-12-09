import { Module } from '@nestjs/common';
import { FooterService } from './footer.service.js';
import { FooterController } from './footer.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FooterEntity } from './entities/footer.entity.js';

/*
  TypeOrmModule -> primary entry point for NestJS applications ton integrate with TypeORM
                -> This module provides methods for configuring database connections and
                   registering entity repositories within the NestJS dependency injection system
  
  forFeature -> used to register entity repositories within feature modules.
             -> creates providers for the specified entities that can be injected into services


*/
@Module({
  imports: [TypeOrmModule.forFeature([FooterEntity])],
  controllers: [FooterController],
  providers: [FooterService],
})
export class FooterModule {}