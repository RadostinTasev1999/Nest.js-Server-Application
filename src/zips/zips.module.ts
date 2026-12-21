import { Module } from '@nestjs/common';
import { ZipsService } from './zips.service.js';
import { ZipsController } from './zips.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ZipEntity } from './entities/zip.entity.js';

/*
TypeOrmModule.forFeature() -> defines which repositories have been created
TypeOrmModule.forFeature([...Entities]) imports TypeormModule provider coming from TYpeormModule.forRoot()
                                        and makes it available inside service using its providers token string

@InjectRepository(EntityName) -> gives the provider token string and use it like any
                                 injectable provider
                                 
*/
@Module({
  imports: [TypeOrmModule.forFeature([ZipEntity])], /* Define repositories */
  controllers: [ZipsController],
  providers: [ZipsService],
})
export class ZipsModule {}