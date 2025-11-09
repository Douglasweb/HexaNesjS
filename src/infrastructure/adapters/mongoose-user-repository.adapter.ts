// Skeleton Mongoose adapter example. Requires @nestjs/mongoose and mongoose packages
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { UserRepositoryPort } from '../../domain/user/ports/user-repository.port';
import { UserEntity } from '../../domain/user/user.entity';
import { UserDocument, User as UserSchema } from '../mongo/user.schema';

@Injectable()
export class MongooseUserRepositoryAdapter implements UserRepositoryPort {
  constructor(@InjectModel(UserSchema.name) private userModel: Model<UserDocument>) {}

  async create(user: UserEntity): Promise<UserEntity> {
    const doc: any = { name: user.name, email: user.email };
    if (user.id && Types.ObjectId.isValid(user.id)) {
      doc._id = user.id;
    }
    const created = await this.userModel.create(doc);
    return new UserEntity(String(created._id), created.name, created.email);
  }

  async findById(id: string): Promise<UserEntity | null> {
  const found = (await (this.userModel as any).findById(id).lean().exec()) as any;
    if (!found) return null;
    return new UserEntity(String(found._id), found.name, found.email);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
  const found = (await (this.userModel as any).findOne({ email }).lean().exec()) as any;
    if (!found) return null;
    return new UserEntity(String(found._id), found.name, found.email);
  }
}
