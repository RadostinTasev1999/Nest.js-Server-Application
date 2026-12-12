import { Test, TestingModule } from '@nestjs/testing';
import { TransportquoteService } from './transportquote.service.js';

describe('TransportquoteService', () => {
  let service: TransportquoteService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TransportquoteService],
    }).compile();

    service = module.get<TransportquoteService>(TransportquoteService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
