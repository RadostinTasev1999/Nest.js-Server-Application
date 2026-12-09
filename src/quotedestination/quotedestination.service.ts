import { Injectable } from '@nestjs/common';
import { CreateQuotedestinationDto } from './dto/create-quotedestination.dto.js';
import { UpdateQuotedestinationDto } from './dto/update-quotedestination.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { QuotedestinationEntity } from './entities/quotedestination.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class QuotedestinationService {
  constructor(
    @InjectRepository(QuotedestinationEntity)
    private readonly quotedestinationRepository: Repository<QuotedestinationEntity>,
  ) {}

  async getRecord(id: number) {
    // TODO: ...
    return this.quotedestinationRepository.findOneBy({ id })
  }
}