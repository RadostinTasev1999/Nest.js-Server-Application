import { Module } from '@nestjs/common';
import { TransportorderService } from './transportorder.service.js';
import { TransportorderController } from './transportorder.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransportOrderEntity } from './entities/transportorder.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([TransportOrderEntity])], // import TypeORM providers 
  controllers: [TransportorderController],
  providers: [TransportorderService],
  exports: [TransportorderService]
})
export class TransportorderModule {}
