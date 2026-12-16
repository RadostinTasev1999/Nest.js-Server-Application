import { Body, Controller, Param, Post } from '@nestjs/common';
import { TransportorderService } from './transportorder.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';

@Controller('transportorder')
export class TransportorderController {
  constructor(private readonly transportorderService: TransportorderService) {}

  @Post(':id')
  postTransportOrder(@Param('id') id: string ,@Body() createOrderDto: CreateOrderDto){
    return this.transportorderService.createOrder(id, createOrderDto)
  }

}
