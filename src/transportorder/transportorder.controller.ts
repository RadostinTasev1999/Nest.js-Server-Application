import { Body, Controller, Param, Post, Get, HttpException, HttpStatus, Query } from '@nestjs/common';
import { TransportorderService } from './transportorder.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';

// GET: http://localhost:3030/transportorder/all
@Controller('transportorder')
export class TransportorderController {
  constructor(private readonly transportorderService: TransportorderService) {}

  @Get('all')
   getAllOrders(){

    try {
      const orders = this.transportorderService.getAllOrders()

      return orders
    } catch (error) {
      throw new HttpException(`Server Error: ${error}`, HttpStatus.INTERNAL_SERVER_ERROR)
    }
  }

  @Get()
  getRecentOrders(@Query('limit') limit: number) {

    try {
      const bookedOrders = this.transportorderService.getOrdersByLimit(limit)

      return bookedOrders

    } catch (error) {
      throw new HttpException('Error retrieveing records', HttpStatus.INTERNAL_SERVER_ERROR)
    }
    

    
  }

  @Get('count')
  getOrdersCount(){

    try {
      const orders_count = this.transportorderService.getOrdersCount();

      return orders_count;
    } catch (error) {
      throw new HttpException('Server Error', HttpStatus.INTERNAL_SERVER_ERROR)
    }
    
  }

  @Post(':id')
  postTransportOrder(@Param('id') id: string ,@Body() createOrderDto: CreateOrderDto){
    return this.transportorderService.createOrder(id, createOrderDto)
  }

}
