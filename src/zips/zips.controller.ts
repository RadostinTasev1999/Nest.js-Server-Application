import { Controller, Param, Query } from '@nestjs/common';
import { ZipsService } from './zips.service.js';
import { Get } from '@nestjs/common';
// import { Public } from 'nestjs-authentication';

// GET: http://localhost:3030/zips?search=${state}
@Controller('zips')
export class ZipsController {
  constructor(private readonly zipsService: ZipsService) {}

  // @Public()
  @Get()
   getFilteredRecord(@Query('search') search: string){
    // search -> input value
    const zips = this.zipsService.getFilteredRecord(search);

    return zips
  }
  
}