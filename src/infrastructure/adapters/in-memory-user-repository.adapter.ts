import { Injectable } from '@nestjs/common';
import { UserRepositoryPort } from '../../domain/user/ports/user-repository.port';
import { UserEntity } from '../../domain/user/user.entity';

@Injectable()
export class InMemoryUserRepositoryAdapter implements UserRepositoryPort {
  private items: Map<string, UserEntity> = new Map();

  async create(user: UserEntity): Promise<UserEntity> {
    this.items.set(user.id, user);
    return user;
  }

  async findById(id: string): Promise<UserEntity | null> {
    return this.items.get(id) ?? null;
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    for (const u of this.items.values()) {
      if (u.email === email) return u;
    }
    return null;
  }
}
