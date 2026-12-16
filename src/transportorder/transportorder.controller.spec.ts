import { Test, TestingModule } from '@nestjs/testing';
import { TransportorderController } from './transportorder.controller.js';
import { TransportorderService } from './transportorder.service.js';

describe('TransportorderController', () => {
  let controller: TransportorderController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TransportorderController],
      providers: [TransportorderService],
    }).compile();

    controller = module.get<TransportorderController>(TransportorderController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
