import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from '../mongo/user.schema';
import { MongooseUserRepositoryAdapter } from '../adapters/mongoose-user-repository.adapter';
import { DI_TOKENS } from '../../shared/constants/di.tokens';

@Module({
  imports: [
    // expects MONGO_URI in environment when used
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])
  ],
  providers: [
    {
      provide: DI_TOKENS.UserRepository,
      useClass: MongooseUserRepositoryAdapter
    },
    MongooseUserRepositoryAdapter
  ],
  exports: [DI_TOKENS.UserRepository]
})
export class UsersMongoModule {}
