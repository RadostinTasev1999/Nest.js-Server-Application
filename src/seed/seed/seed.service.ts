import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdminEntity } from '../../admins/entities/admin.entity.js';
import { PasswordHasher } from '@nestjs/authentication';
import { ZipEntity } from '../../zips/entities/zip.entity.js';
import { zips } from '../data/zips.seed.js';

@Injectable()
export class SeedService {
// inject Repository that interacts with database
  constructor(
    @InjectRepository(AdminEntity) 
      private readonly adminRepository: Repository<AdminEntity>,
    @InjectRepository(ZipEntity)
      private readonly zipRepository: Repository<ZipEntity>,
      private readonly passwordHasher: PasswordHasher
  ) {}

  async hashPassword(password: string){
    // Admin1926
    return this.passwordHasher.hash(password)
  }

  async seedAdminTable() {
    // Clear existing data:
    await this.adminRepository.clear();
    
    const plain_password = process.env.ADMIN_PASSWORD

    if (!plain_password) {
      throw new Error('Error retrieveing password from env. variable')
    }

    const hashed_password = await this.hashPassword(plain_password);
  //  $scrypt$ln=17,r=8,p=1$BZM+1etuwt+Hwt52bjxBbA$xfeWtiThaam4ziylML0a4jiHBwklXYkG1+Ye7Jr/IYk
    
    // Seed with new data
    
      const admin_record = this.adminRepository.create({
        email: process.env.ADMIN_EMAIL,
        password_hash: hashed_password,
        is_active: true
      });

      await this.adminRepository.save(admin_record);
    
  }

  async seedZipsTable() {
    // clear existing data
    await this.zipRepository.clear();

    // seed with new data

    for (const el of zips) {

      const zipsRecord = this.zipRepository.create({
        id: el.id,
        zip: el.zip,
        city: el.city,
        state: el.state,
        state_name: el.state_name,
        type: el.type,
        county_fips: el.county_fips,
        county_name: el.county_name,
        county_fips_all: el.county_fips_all,
        lat: el.lat,
        lng: el.lng
      })

      await this.zipRepository.save(zipsRecord)
      
    }

  }

  

}


/*
  https://docs.nestjs.com/faq/common-errors
  https://docs.nestjs.com/security/encryption-and-hashing
*/