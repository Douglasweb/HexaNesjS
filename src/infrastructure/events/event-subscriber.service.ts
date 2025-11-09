import { Injectable, OnModuleInit } from '@nestjs/common';
import { InMemoryEventBusAdapter } from './in-memory-event-bus.adapter';
import { UserCreatedEvent } from '../../domain/events/user-created.event';

@Injectable()
export class EventSubscriberService implements OnModuleInit {
  constructor(private readonly bus: InMemoryEventBusAdapter) {}

  onModuleInit() {
    // register a handler that reacts to UserCreatedEvent
    this.bus.register(async (e) => {
      if (e instanceof UserCreatedEvent) {
        // for demo: just log to console (could enqueue jobs, send emails, etc.)
        // eslint-disable-next-line no-console
        console.log('[EventSubscriber] UserCreatedEvent', e.payload);
      }
    });
  }
}
