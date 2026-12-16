import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdminEntity } from '../../admins/entities/admin.entity.js';
import { PasswordHasher } from '@nestjs/authentication';

@Injectable()
export class SeedService {

  constructor(
    @InjectRepository(AdminEntity) 
      private readonly adminRepository: Repository<AdminEntity>,
      private readonly passwordHasher: PasswordHasher
  ) {}

  async hashPassword(password: string){
    return this.passwordHasher.hash(password)
  }

  async run() {
    // Clear existing data:
    await this.adminRepository.clear();

    // hash password
    // Admin1926
    
    const plain_password = process.env.ADMIN_PASSWORD

    if (!plain_password) {
      throw new Error('Error retrieveing password from env. variable')
    }

    const hashed_password = await this.hashPassword(plain_password);
  //  $scrypt$ln=17,r=8,p=1$BZM+1etuwt+Hwt52bjxBbA$xfeWtiThaam4ziylML0a4jiHBwklXYkG1+Ye7Jr/IYk
    console.log('Hashed password is:', hashed_password)
    // Seed with new data
    
      const admin_record = this.adminRepository.create({
        email: process.env.ADMIN_EMAIL,
        password_hash: hashed_password,
        is_active: true
      });

      await this.adminRepository.save(admin_record);
    
  }

}
