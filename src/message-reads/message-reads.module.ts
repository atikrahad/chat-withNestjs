import { Module } from '@nestjs/common';
import { MessageReadsController } from './message-reads.controller';
import { MessageReadsService } from './message-reads.service';

@Module({
  controllers: [MessageReadsController],
  providers: [MessageReadsService],
})
export class MessageReadsModule {}
