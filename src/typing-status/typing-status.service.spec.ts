import { Test, TestingModule } from '@nestjs/testing';
import { TypingStatusService } from './typing-status.service';

describe('TypingStatusService', () => {
  let service: TypingStatusService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TypingStatusService],
    }).compile();

    service = module.get<TypingStatusService>(TypingStatusService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
