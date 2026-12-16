import { Body, Controller } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { Post } from '@nestjs/common';
import { CreateAdminDto } from './dto/create-admin.dto.js';

// POST: http://localhost:3030/auth/login
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  handleLogin(@Body() createAdminDto: CreateAdminDto){
    return this.authService.adminLogin(createAdminDto)
  }


}
