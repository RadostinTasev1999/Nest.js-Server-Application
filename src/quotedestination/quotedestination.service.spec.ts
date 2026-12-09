import { Test, TestingModule } from '@nestjs/testing';
import { QuotedestinationService } from './quotedestination.service.js';

describe('QuotedestinationService', () => {
  let service: QuotedestinationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [QuotedestinationService],
    }).compile();

    service = module.get<QuotedestinationService>(QuotedestinationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
