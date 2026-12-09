import { Injectable } from '@nestjs/common';
import { LandingpageEntity } from './entities/landingpage.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class LandingpageService {
  constructor(@InjectRepository(LandingpageEntity) private readonly landingpageRepository: Repository<LandingpageEntity>){}

  async getAll(){
    return this.landingpageRepository.find();
  }

  async getSingleRecord(id: number){
    // TODO
    return this.landingpageRepository.findOneBy({ id })
  }

}
