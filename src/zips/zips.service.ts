import { Injectable } from '@nestjs/common';
import { CreateZipDto } from './dto/create-zip.dto.js';
import { UpdateZipDto } from './dto/update-zip.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { ZipEntity } from './entities/zip.entity.js';
import { ILike, Repository } from 'typeorm';

@Injectable()
export class ZipsService {

  constructor(@InjectRepository(ZipEntity) private readonly zipRepository: Repository<ZipEntity>) {}
  
  async getFilteredRecord(search: string){
    // search -> input value
    const searchTerm = search.trim();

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
