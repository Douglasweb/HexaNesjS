import { Module } from '@nestjs/common';
import { UserController } from '../controllers/user.controller';
import { InMemoryUserRepositoryAdapter } from '../adapters/in-memory-user-repository.adapter';
import { DI_TOKENS } from '../../shared/constants/di.tokens';
import { CreateUserUseCase } from '../../application/user/use-cases/create-user.usecase';
import { InMemoryEventBusAdapter } from '../events/in-memory-event-bus.adapter';
import { DI_EVENTS } from '../../shared/constants/di.tokens';
import { EventSubscriberService } from '../events/event-subscriber.service';

@Module({
  controllers: [UserController],
  providers: [
    CreateUserUseCase,
    {
      provide: DI_TOKENS.UserRepository,
      useClass: InMemoryUserRepositoryAdapter
    }
    ,
    {
      provide: DI_EVENTS.EventBus,
      useClass: InMemoryEventBusAdapter
    },
    // also register the class itself so it can be injected by type
    InMemoryEventBusAdapter,
    EventSubscriberService
  ],
  exports: []
})
export class UsersModule {}
