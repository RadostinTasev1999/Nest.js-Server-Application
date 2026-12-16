import { Injectable } from '@nestjs/common';
import { AdminsService } from '../admins/admins.service.js';
import { CreateAdminDto } from './dto/create-admin.dto.js';

@Injectable()
export class AuthService {

  constructor(private readonly adminService: AdminsService){}

  adminLogin({ email, password }: CreateAdminDto){
    
    // { email: 'radostin@gmail.com', password: 'Radostin123456' }
    //! Call Admin Service
    const admin_record = this.adminService.getRecord({ email });

    console.log('Admin record is:', admin_record)

  }

}

