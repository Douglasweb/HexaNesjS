export abstract class DomainEvent {
  public readonly occurredAt: Date;
  constructor(public readonly name: string, public readonly payload: any) {
    this.occurredAt = new Date();
  }
}
