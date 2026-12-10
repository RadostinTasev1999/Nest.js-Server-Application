import { PartialType } from '@nestjs/mapped-types';
import { CreateZipDto } from './create-zip.dto.js';

export class UpdateZipDto extends PartialType(CreateZipDto) {}
