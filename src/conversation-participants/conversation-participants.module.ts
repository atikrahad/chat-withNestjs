import { Module } from '@nestjs/common';
import { ConversationParticipantsController } from './conversation-participants.controller';
import { ConversationParticipantsService } from './conversation-participants.service';

@Module({
  controllers: [ConversationParticipantsController],
  providers: [ConversationParticipantsService],
})
export class ConversationParticipantsModule {}
