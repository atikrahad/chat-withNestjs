import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { ConversationsModule } from './conversations/conversations.module';
import { ConversationParticipantsModule } from './conversation-participants/conversation-participants.module';
import { MessagesModule } from './messages/messages.module';
import { MessageAttachmentsController } from './message-attachments/message-attachments.controller';
import { MessageAttachmentsModule } from './message-attachments/message-attachments.module';
import { MessageReadsModule } from './message-reads/message-reads.module';
import { MessageReactionsModule } from './message-reactions/message-reactions.module';
import { UserPresenceModule } from './user-presence/user-presence.module';
import { TypingStatusModule } from './typing-status/typing-status.module';
import { ConnectionRequestsModule } from './connection-requests/connection-requests.module';
import { BlockedUsersModule } from './blocked-users/blocked-users.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [
    UserModule,
    ConversationsModule,
    ConversationParticipantsModule,
    MessagesModule,
    MessageAttachmentsModule,
    MessageReadsModule,
    MessageReactionsModule,
    UserPresenceModule,
    TypingStatusModule,
    ConnectionRequestsModule,
    BlockedUsersModule,
    NotificationsModule,
  ],
  controllers: [AppController, MessageAttachmentsController],
  providers: [AppService],
})
export class AppModule {}
