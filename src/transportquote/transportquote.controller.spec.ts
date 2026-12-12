import { Test, TestingModule } from '@nestjs/testing';
import { TransportquoteController } from './transportquote.controller.js';
import { TransportquoteService } from './transportquote.service.js';

describe('TransportquoteController', () => {
  let controller: TransportquoteController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TransportquoteController],
      providers: [TransportquoteService],
    }).compile();

    controller = module.get<TransportquoteController>(TransportquoteController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
