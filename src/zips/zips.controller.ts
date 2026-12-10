import { Controller, Param, Query } from '@nestjs/common';
import { ZipsService } from './zips.service.js';
import { Get } from '@nestjs/common';

@Controller('zips')
export class ZipsController {
  constructor(private readonly zipsService: ZipsService) {}

  @Get()
   getFilteredRecord(@Query('search') search: string){

    const zips = this.zipsService.getFilteredRecord(search);

    return zips
  }
  
}