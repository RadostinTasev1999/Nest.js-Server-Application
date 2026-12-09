import { Module } from '@nestjs/common';
import { LandingpageService } from './landingpage.service.js';
import { LandingpageController } from './landingpage.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LandingpageEntity } from './entities/landingpage.entity.js';

// forFeature() -> method to define which repositories are registered in the current scope.
//              -> This enables us to inject the specified repository into LandingpageService with @InjectRepository() decorator
@Module({
  imports: [TypeOrmModule.forFeature([LandingpageEntity])],
  controllers: [LandingpageController],
  providers: [LandingpageService],
})
export class LandingpageModule {}
