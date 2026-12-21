import { Body, Controller, Post, Get, Param, Patch, ParseIntPipe, HttpException, HttpStatus } from '@nestjs/common';
import { TransportquoteService } from './transportquote.service.js';
import { TransportQuoteDto } from './dto/create-quote.dto.js';
import { UpdateTransportquoteDto } from './dto/update-quote.dto.js';

// GET: http://localhost:3030/transportquote/all
@Controller('transportquote')
export class TransportquoteController {
  constructor(private readonly transportquoteService: TransportquoteService) {}

@Get('all')
getAllQuotes(){

  try {
    const quotes = this.transportquoteService.getAllQuotes()
    return quotes
  } catch (error) {
    throw new HttpException(`Server Error: ${error}`, HttpStatus.INTERNAL_SERVER_ERROR)
  }
  
}

@Get('confirmed')
async getConfirmedQuotes() {
  try {
    const confirmed_quotes = this.transportquoteService.getConfirmedQuotes();
    return confirmed_quotes

  } catch (error) {
    throw new HttpException('Error retrieveing confirmed quotes count', HttpStatus.INTERNAL_SERVER_ERROR)
  }
  

}


  @Get('unbooked')
  async getUnbookedQuotes() {
    try {
      const unbooked_quotes = await this.transportquoteService.getUnbookedQuotes();

      return unbooked_quotes.length
    } catch (error) {
        throw new HttpException('Error retrieveing unbooked quotes count', HttpStatus.INTERNAL_SERVER_ERROR)
    }
  }

  @Get('count')
  getRecordsCount() {

    try {
      const transport_quotes = this.transportquoteService.getQuotesCount();

      return transport_quotes
    } catch (error) {
      throw new HttpException(`Server error: ${error}`,HttpStatus.INTERNAL_SERVER_ERROR)
    }
    
  }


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
