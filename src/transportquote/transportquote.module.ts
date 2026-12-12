import { Module } from '@nestjs/common';
import { TransportquoteService } from './transportquote.service.js';
import { TransportquoteController } from './transportquote.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransportquoteEntity } from './entities/transportquote.entity.js' 

@Module({
  imports: [TypeOrmModule.forFeature([TransportquoteEntity])],
  controllers: [TransportquoteController],
  providers: [TransportquoteService],
})
export class TransportquoteModule {}
