import { Body, Controller, Post, Get, Param, Patch, ParseIntPipe, HttpException, HttpStatus } from '@nestjs/common';
import { TransportquoteService } from './transportquote.service.js';
import { TransportQuoteDto } from './dto/create-quote.dto.js';
import { UpdateTransportquoteDto } from './dto/update-quote.dto.js';

// GET: http://localhost:3030/transportquote/all
// edit resource name to transportquotes
// Get ('') -> index route
@Controller('transportquotes')
export class TransportquoteController {
  constructor(private readonly transportquoteService: TransportquoteService) {}
// Fixed
@Get('') 
getAllQuotes(){

  try {
    const quotes = this.transportquoteService.getAllQuotes()
    return quotes
  } catch (error) {
    throw new HttpException('Server error', HttpStatus.INTERNAL_SERVER_ERROR); 
  }
  
}

// Fixed
@Get('confirmed')
async getConfirmedQuotes() {
  try {
    const confirmed_quotes = this.transportquoteService.getConfirmedQuotes();
    return confirmed_quotes

  } catch (error) {
    throw new HttpException('Error retrieveing confirmed quotes count', HttpStatus.INTERNAL_SERVER_ERROR)
  }

}

  // Fixed
  @Get('unbooked')
  async getUnbookedQuotes() {
    try {
      const unbooked_quotes = await this.transportquoteService.getUnbookedQuotes();

      return unbooked_quotes.length
    } catch (error) {
        throw new HttpException('Error retrieveing unbooked quotes count', HttpStatus.INTERNAL_SERVER_ERROR)
    }
  }
// Fixed
  @Get('count')
  getRecordsCount() {

    try {
      const transport_quotes = this.transportquoteService.getQuotesCount();

      return transport_quotes
    } catch (error) {
      throw new HttpException('Server Error',HttpStatus.INTERNAL_SERVER_ERROR)
    }
    
  }

// Fixed
  @Get(':id')
  getSingleRecord(@Param('id') quoteId: number){

    try {
      const quote_record = this.transportquoteService.getSingleRecord(quoteId)

      return quote_record
    } catch (error) {
      throw new HttpException('Server Error', HttpStatus.INTERNAL_SERVER_ERROR)
    }
     
  }
// Fixed
  @Get(':id/price')
  getTransportQuotePrice(@Param('id', ParseIntPipe) id: number){

    try {
     const quote_price = this.transportquoteService.getTransportQuotePrice(id)
     return quote_price 
    } catch (error) {
      throw new HttpException('Server Error', HttpStatus.INTERNAL_SERVER_ERROR)
    }
     
  }

  // Fixed
  @Post()
  createTransportQuote(@Body() createTransportQuoteDto: TransportQuoteDto){
    try {
     const new_quote = this.transportquoteService.createSingleQuote(createTransportQuoteDto)
     return new_quote 
    } catch (error) {
      throw new HttpException('Server error', HttpStatus.INTERNAL_SERVER_ERROR)
    }
     
    }
  // http://localhost:3030/transportquotes/${quote_id}
  // Fixed
  @Patch(':id')
  updateRecord(@Param('id') quoteId: number, @Body() updateTransportquoteDto: UpdateTransportquoteDto){
    try {
      const updated_quote = this.transportquoteService.updateSingleQuote(updateTransportquoteDto, quoteId)
      return updated_quote
    } catch (error) {
      throw new HttpException('Server Error', HttpStatus.INTERNAL_SERVER_ERROR)
    }  
    
  
  
  }

}
