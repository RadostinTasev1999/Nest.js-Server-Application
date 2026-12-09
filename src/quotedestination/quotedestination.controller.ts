import { Controller, Get, Param } from '@nestjs/common';
import { QuotedestinationService } from './quotedestination.service.js';

@Controller('quotedestination')
export class QuotedestinationController {
  constructor(private readonly quotedestinationService: QuotedestinationService) {}

  @Get(':id')
  getSingleRecord(@Param('id') id: number){

    return this.quotedestinationService.getRecord(id)
  }
  
}
