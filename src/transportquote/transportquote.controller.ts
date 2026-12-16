import { Body, Controller, Post, Get, Param, Patch, ParseIntPipe } from '@nestjs/common';
import { TransportquoteService } from './transportquote.service.js';
import { TransportQuoteDto } from './dto/create-quote.dto.js';
import { UpdateTransportquoteDto } from './dto/update-quote.dto.js';

// transportquote/:id/price
@Controller('transportquote')
export class TransportquoteController {
  constructor(private readonly transportquoteService: TransportquoteService) {}

  @Get(':id')
  getSingleRecord(@Param('id') quoteId: number){

    return this.transportquoteService.getSingleRecord(quoteId)
  }

  @Get(':id/price')
  getTransportQuotePrice(@Param('id', ParseIntPipe) id: number){

    return this.transportquoteService.getTransportQuotePrice(id)
  }


  @Post()
  createTransportQuote(@Body() createTransportQuoteDto: TransportQuoteDto){
      return this.transportquoteService.createSingleQuote(createTransportQuoteDto)
  }

  @Patch(':id')
  updateRecord(@Param('id') quoteId: number, @Body() updateTransportquoteDto: UpdateTransportquoteDto){
    return this.transportquoteService.updateSingleQuote(updateTransportquoteDto, quoteId)
  }

}
