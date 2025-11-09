import { UserEntity, UserId } from '../user.entity';

export interface UserRepositoryPort {
  create(user: UserEntity): Promise<UserEntity>;
  findById(id: UserId): Promise<UserEntity | null>;
  findByEmail(email: string): Promise<UserEntity | null>;
}
