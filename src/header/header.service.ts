import { Injectable } from '@nestjs/common';
import { CreateHeaderDto } from './dto/create-header.dto.js';
import { UpdateHeaderDto } from './dto/update-header.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Header } from './entities/header.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class HeaderService {

  /*
    Repository -> Acts like an entity manager, but its operations are limited to a concrete entity
               -> 
  */
  /*
    Repository<Header> -> TypeORM repository that works with the Header entity.


  */
//   -> We inject Repository specifically for Header
  constructor(@InjectRepository(Header) private readonly headerRepository: Repository<Header>) {}

  create(createHeaderDto: CreateHeaderDto) {
    return 'This action adds a new header';
  }

  async getHeaderData() {

    const header = await this.headerRepository.findOneBy({ id: 1} )

    console.log('getHeaderData is:', header)

    return header?.json_data
  }

  async findOne(id: number) {
    
  // Find by primary key: returns null if no row matches
  const header = await this.headerRepository.findOneBy({ id })

  return header?.json_data

  }

  update(id: number, updateHeaderDto: UpdateHeaderDto) {
    return `This action updates a #${id} header`;
  }

  remove(id: number) {
    return `This action removes a #${id} header`;
  }
}
