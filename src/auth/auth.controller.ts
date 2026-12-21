import { Body, Controller } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { Post } from '@nestjs/common';
import { LoginDto } from './dto/login.dto.js';

// POST: http://localhost:3030/auth/login
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  handleLogin(@Body() credentials: LoginDto) {
    return this.authService.adminLogin(credentials);
  }
}
