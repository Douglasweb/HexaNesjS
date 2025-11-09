import { Module } from '@nestjs/common';
import { UsersModule } from './infrastructure/modules/users.module';

@Module({
  imports: [UsersModule],
  controllers: [],
  providers: []
})
export class AppModule {}
