import { PartialType } from '@nestjs/mapped-types';
import { CreateHeaderDto } from './create-header.dto.js';

export class UpdateHeaderDto extends PartialType(CreateHeaderDto) {}
