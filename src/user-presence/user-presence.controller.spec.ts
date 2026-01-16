import { Test, TestingModule } from '@nestjs/testing';
import { UserPresenceController } from './user-presence.controller';

describe('UserPresenceController', () => {
  let controller: UserPresenceController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserPresenceController],
    }).compile();

    controller = module.get<UserPresenceController>(UserPresenceController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
