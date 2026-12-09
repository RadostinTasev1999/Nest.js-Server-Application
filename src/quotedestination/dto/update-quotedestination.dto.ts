import { PartialType } from '@nestjs/mapped-types';
import { CreateQuotedestinationDto } from './create-quotedestination.dto.js';

export class UpdateQuotedestinationDto extends PartialType(CreateQuotedestinationDto) {}
