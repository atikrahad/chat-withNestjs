import { Module } from '@nestjs/common';
import { UserPresenceController } from './user-presence.controller';
import { UserPresenceService } from './user-presence.service';

@Module({
  controllers: [UserPresenceController],
  providers: [UserPresenceService],
})
export class UserPresenceModule {}
