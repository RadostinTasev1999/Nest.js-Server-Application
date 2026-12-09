import { Controller, Get } from '@nestjs/common';
import { FooterService } from './footer.service.js';

@Controller('footer')
export class FooterController {
  constructor(private readonly footerService: FooterService) {}

  @Get()
  getAllData(){
    return this.footerService.getFooterData()
  }

}
