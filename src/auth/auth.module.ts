import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { AdminsService } from '../admins/admins.service.js';
import { AdminsModule } from '../admins/admins.module.js';

@Module({
  imports: [AdminsModule],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
