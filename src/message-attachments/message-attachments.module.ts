import { Module } from '@nestjs/common';
import { MessageAttachmentsService } from './message-attachments.service';

@Module({
  providers: [MessageAttachmentsService],
})
export class MessageAttachmentsModule {}
