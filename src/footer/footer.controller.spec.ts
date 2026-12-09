import { Test, TestingModule } from '@nestjs/testing';
import { FooterController } from './footer.controller.js';
import { FooterService } from './footer.service.js';

describe('FooterController', () => {
  let controller: FooterController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FooterController],
      providers: [FooterService],
    }).compile();

    controller = module.get<FooterController>(FooterController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
