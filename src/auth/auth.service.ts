import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AdminsService } from '../admins/admins.service.js';
import { LoginDto } from './dto/login.dto.js';
import { PasswordHasher } from '@nestjs/authentication';
import { JwtService } from '@nestjs/jwt';

type AdminLoginResponse = {
  accessToken: string;
  tokenType: 'Bearer';
  admin: {
    id: string;
    email: string;
  };
};

@Injectable()
export class AuthService {
  constructor(
    private readonly adminService: AdminsService,
    private readonly passwordHasher: PasswordHasher,
    private readonly jwtService: JwtService
  ) {}

  async checkPassword(password: string, hashedPassword: string) {
    return this.passwordHasher.verify(password, hashedPassword);
  }

  async adminLogin({ email, password }: LoginDto): Promise<AdminLoginResponse> {
    // { email: 'radostin@gmail.com', password: 'Radostin123456' }
    //! Call Admin Service
    const admin_record = await this.adminService.getRecord({ email });

    // Error handling
    if (!admin_record) {
      throw new UnauthorizedException('Invalid credentials')
    }

    const hashed_password = admin_record.password_hash;
    const isValidPassword = await this.checkPassword(password, hashed_password);

    if (!isValidPassword) {
      throw new UnauthorizedException('Invalid password');
    }
    const payload = { email: admin_record.email, sub: admin_record.id }
    // jwtService.sign() -> generates JWT from a subset of payload properties
    // return the token as an object with access_token property
    return {
      accessToken: this.jwtService.sign(payload),
      tokenType: 'Bearer',
      admin: {
        id: payload.sub,
        email: payload.email,
      }
    };
  }
}
