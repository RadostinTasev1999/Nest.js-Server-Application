import { Injectable } from '@nestjs/common';
import { CreateAdminDto } from './dto/create-admin.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdminEntity } from './entities/admin.entity.js';



@Injectable()
export class AdminsService {

  constructor(@InjectRepository(AdminEntity) private readonly adminRepository: Repository<AdminEntity>){}

  async getRecord({ email }: CreateAdminDto){

    // Find record in Postgres SQL and return the record
    const record = await this.adminRepository.findOneBy({ email })

    return record
  }
}