export type UserId = string;

export class UserEntity {
  constructor(
    public readonly id: UserId,
    public readonly name: string,
    public readonly email: string
  ) {}
}
