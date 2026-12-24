import {
  Controller,
  HttpException,
  HttpStatus,
  Param,
  Query,
} from '@nestjs/common';
import { ZipsService } from './zips.service.js';
import { Get } from '@nestjs/common';
// import { Public } from 'nestjs-authentication';

// GET: http://localhost:3030/zips?search=${state}
@Controller('zips')
export class ZipsController {
  constructor(private readonly zipsService: ZipsService) {}

  // @Public()
  // Fixed
  @Get()
  getFilteredRecord(@Query('search') search: string) {
    // search -> input value
    try {
      const zips = this.zipsService.getFilteredRecord(search);
      return zips;
    } catch (error) {
      throw new HttpException('Server Error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
