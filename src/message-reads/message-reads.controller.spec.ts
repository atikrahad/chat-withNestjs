import { Test, TestingModule } from '@nestjs/testing';
import { MessageReadsController } from './message-reads.controller';

describe('MessageReadsController', () => {
  let controller: MessageReadsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MessageReadsController],
    }).compile();

    controller = module.get<MessageReadsController>(MessageReadsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
