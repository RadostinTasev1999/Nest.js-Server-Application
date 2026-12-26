import { Module } from '@nestjs/common';
import { TrackingService } from './tracking.service.js';
import { TrackingController } from './tracking.controller.js';
import { TransportorderModule } from '../transportorder/transportorder.module.js';

@Module({
  imports: [TransportorderModule],
  controllers: [TrackingController],
  providers: [TrackingService]
})
export class TrackingModule {}
