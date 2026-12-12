import { Body, Controller, Post, Get, Param } from '@nestjs/common';
import { TransportquoteService } from './transportquote.service.js';
import { TransportQuoteDto } from './dto/create-quote.dto.js';

@Controller('transportquote')
export class TransportquoteController {
  constructor(private readonly transportquoteService: TransportquoteService) {}

  @Get(':id')
  getSingleRecord(@Param('id') quoteId: number){

    return this.transportquoteService.getSingleRecord(quoteId)
  }


  @Post()
  createTransportQuote(@Body() createTransportQuoteDto: TransportQuoteDto){
      return this.transportquoteService.createSingleQuote(createTransportQuoteDto)
  }

}
