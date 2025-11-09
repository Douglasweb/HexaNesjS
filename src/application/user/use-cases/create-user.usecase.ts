import { Injectable, Inject, Optional } from '@nestjs/common';
import { UserEntity } from '../../../domain/user/user.entity';
import { UserRepositoryPort } from '../../../domain/user/ports/user-repository.port';
import { DI_TOKENS, DI_EVENTS } from '../../../shared/constants/di.tokens';
import { CreateUserDTO } from '../dtos/create-user.dto';
import { EventBusPort } from '../../../domain/events/event-bus.port';
import { UserCreatedEvent } from '../../../domain/events/user-created.event';

// NOTE: Application layer contains pure business rules; in Nest projects
// it's common to keep UseCases as plain classes. Here we mark as Injectable
// to allow DI in the outer layer (infrastructure) when wiring.
@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject(DI_TOKENS.UserRepository)
    private readonly userRepo: UserRepositoryPort,
    @Optional()
    @Inject(DI_EVENTS.EventBus)
    private readonly eventBus?: EventBusPort
  ) {}

  async execute(dto: CreateUserDTO): Promise<UserEntity> {
    const id = Date.now().toString();
    const user = new UserEntity(id, dto.name, dto.email);
    const created = await this.userRepo.create(user);

    // publish domain event if eventBus is available
    try {
      if (this.eventBus) {
        await this.eventBus.publish(new UserCreatedEvent(created.id, created.email));
      }
    } catch (e) {
      // swallow errors from event publishing to not break core flow
    }

    return created;
  }
}
