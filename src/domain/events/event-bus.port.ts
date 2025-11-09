import { DomainEvent } from './domain-event';

export interface EventBusPort {
  publish(event: DomainEvent): Promise<void>;
}
