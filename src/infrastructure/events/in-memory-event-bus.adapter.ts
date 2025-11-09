import { Injectable } from '@nestjs/common';
import { EventBusPort } from '../../domain/events/event-bus.port';
import { DomainEvent } from '../../domain/events/domain-event';

@Injectable()
export class InMemoryEventBusAdapter implements EventBusPort {
  private handlers: ((e: DomainEvent) => Promise<void>)[] = [];
  // store published events for testing/inspection
  public published: DomainEvent[] = [];

  async publish(event: DomainEvent): Promise<void> {
    this.published.push(event);
    // In-memory: call all handlers
    await Promise.all(this.handlers.map((h) => h(event)));
  }

  // For test/demo: allow registration of handlers
  register(handler: (e: DomainEvent) => Promise<void>) {
    this.handlers.push(handler);
  }
}
