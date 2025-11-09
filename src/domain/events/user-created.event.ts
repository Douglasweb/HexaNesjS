import { DomainEvent } from './domain-event';

export class UserCreatedEvent extends DomainEvent {
  constructor(public readonly userId: string, public readonly email: string) {
    super('UserCreated', { userId, email });
  }
}
