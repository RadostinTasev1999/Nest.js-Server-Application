import { Controller } from '@nestjs/common';
import { AdminsService } from './admins.service.js';

@Controller('admins')
export class AdminsController {
  constructor(private readonly adminsService: AdminsService) {}
}
