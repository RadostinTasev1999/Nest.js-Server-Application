import { Injectable } from '@nestjs/common';
import { FooterEntity } from './entities/footer.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class FooterService {

  constructor(@InjectRepository(FooterEntity) private readonly footerRepository: Repository<FooterEntity>) {}

  async getFooterData(){
    const footerData = await this.footerRepository.find();

    console.log('Footer Data in FooterService is:', footerData)

    return footerData
  }

}
