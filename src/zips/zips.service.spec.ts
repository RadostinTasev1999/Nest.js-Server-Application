import { Test, TestingModule } from '@nestjs/testing';
import { ZipsService } from './zips.service.js';

describe('ZipsService', () => {
  let service: ZipsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ZipsService],
    }).compile();

    service = module.get<ZipsService>(ZipsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
