import { Controller, Get, HttpException, HttpStatus, Param } from '@nestjs/common';
import { TrackingService } from './tracking.service.js';

// GET: http://localhost:3030/tracking/12
@Controller('tracking')
export class TrackingController {
  constructor(private readonly trackingService: TrackingService) {}
  // edit /tracking?orderId=${orderId}
  @Get(':id')
  async getOrderById(@Param('id') quoteId: string) {
    try {
      const order = this.trackingService.getOrderById(quoteId);
      return order
    } catch (error) {
      throw new HttpException(`${error}`, HttpStatus.INTERNAL_SERVER_ERROR)
    }
    
  }
  
}
