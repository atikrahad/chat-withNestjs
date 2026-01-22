import { Module } from '@nestjs/common';
import { TypingStatusController } from './typing-status.controller';
import { TypingStatusService } from './typing-status.service';

@Module({
  controllers: [TypingStatusController],
  providers: [TypingStatusService],
})
export class TypingStatusModule {}
