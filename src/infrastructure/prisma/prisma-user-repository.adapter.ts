// Example Prisma adapter placeholder. This file shows how a real adapter
// would implement the domain port and live in infrastructure. It intentionally
// does not import domain classes that would introduce framework dependencies.
// In a real project you'd import PrismaClient and map between Prisma models
// and domain entities.

import { Injectable } from '@nestjs/common';
import { UserRepositoryPort } from '../../domain/user/ports/user-repository.port';
import { UserEntity } from '../../domain/user/user.entity';

@Injectable()
export class PrismaUserRepositoryAdapter implements UserRepositoryPort {
  // constructor(private prisma: PrismaClient) {}

  async create(user: UserEntity): Promise<UserEntity> {
    // map to prisma and persist
    return user;
  }

  async findById(id: string): Promise<UserEntity | null> {
    return null;
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return null;
  }
}
