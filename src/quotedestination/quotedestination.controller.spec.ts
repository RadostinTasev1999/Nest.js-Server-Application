import { Test, TestingModule } from '@nestjs/testing';
import { QuotedestinationController } from './quotedestination.controller.js';
import { QuotedestinationService } from './quotedestination.service.js';

describe('QuotedestinationController', () => {
  let controller: QuotedestinationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [QuotedestinationController],
      providers: [QuotedestinationService],
    }).compile();

    controller = module.get<QuotedestinationController>(QuotedestinationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
