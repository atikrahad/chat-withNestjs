import { Test, TestingModule } from '@nestjs/testing';
import { ConversationParticipantsController } from './conversation-participants.controller';

describe('ConversationParticipantsController', () => {
  let controller: ConversationParticipantsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ConversationParticipantsController],
    }).compile();

    controller = module.get<ConversationParticipantsController>(
      ConversationParticipantsController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
