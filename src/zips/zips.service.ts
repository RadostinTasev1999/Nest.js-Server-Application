import { Injectable } from '@nestjs/common';
import { CreateZipDto } from './dto/create-zip.dto.js';
import { UpdateZipDto } from './dto/update-zip.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Zip } from './entities/zip.entity.js';
import { ILike, Repository } from 'typeorm';

@Injectable()
export class ZipsService {

  constructor(@InjectRepository(Zip) private readonly zipRepository: Repository<Zip>) {}
  
  async getFilteredRecord(search: string){
    const searchTerm = search.trim();

    console.log('Search term is:', searchTerm)
    if (searchTerm.length < 2) {
      return []
    }

    const result = await this.zipRepository.find({
      where: [
        { zip: ILike(`%${searchTerm}%`)},
        { city: ILike(`%${searchTerm}%`)}
      ],
      take: 10,
      order:{
        city: 'ASC'
      }
    })
   
    return result
    
  }
}
