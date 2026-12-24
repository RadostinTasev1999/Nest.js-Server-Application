import { Body, Controller, HttpException, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { Post } from '@nestjs/common';
import { LoginDto } from './dto/login.dto.js';

// POST: http://localhost:3030/auth/login
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  handleLogin(@Body() credentials: LoginDto) {

    try {
     const login = this.authService.adminLogin(credentials);
     return login
    } catch (error) {
      throw new HttpException('Server Error', HttpStatus.INTERNAL_SERVER_ERROR)
    }
    
  }
}
