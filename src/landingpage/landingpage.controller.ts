import { Controller, Get, Param } from '@nestjs/common';
import { LandingpageService } from './landingpage.service.js';

@Controller('landingpage')
export class LandingpageController {
  constructor(private readonly landingpageService: LandingpageService) {}

 @Get()
 getAllData(){
  return this.landingpageService.getAll();
 }

 @Get(':id')
 getById(@Param('id') id: number){
  return this.landingpageService.getSingleRecord(id)
 }


}
