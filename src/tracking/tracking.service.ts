import { Injectable } from '@nestjs/common';
import { TransportorderService } from '../transportorder/transportorder.service.js';

@Injectable()
export class TrackingService {
  constructor(private readonly transportorderService: TransportorderService){}

  async getOrderById(quoteId: string) {
    return this.transportorderService.getOrderByQuoteId(quoteId)
  }

}
