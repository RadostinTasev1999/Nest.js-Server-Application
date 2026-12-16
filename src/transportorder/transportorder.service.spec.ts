import { Test, TestingModule } from '@nestjs/testing';
import { TransportorderService } from './transportorder.service.js';

describe('TransportorderService', () => {
  let service: TransportorderService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TransportorderService],
    }).compile();

    service = module.get<TransportorderService>(TransportorderService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
