import { Test, TestingModule } from '@nestjs/testing';
import { ConversationParticipantsService } from './conversation-participants.service';

describe('ConversationParticipantsService', () => {
  let service: ConversationParticipantsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ConversationParticipantsService],
    }).compile();

    service = module.get<ConversationParticipantsService>(
      ConversationParticipantsService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
