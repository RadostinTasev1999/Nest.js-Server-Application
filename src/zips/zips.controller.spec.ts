import { Test, TestingModule } from '@nestjs/testing';
import { ZipsController } from './zips.controller.js';
import { ZipsService } from './zips.service.js';

describe('ZipsController', () => {
  let controller: ZipsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ZipsController],
      providers: [ZipsService],
    }).compile();

    controller = module.get<ZipsController>(ZipsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
