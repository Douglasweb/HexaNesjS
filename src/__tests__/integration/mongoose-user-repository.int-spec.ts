import { MongoMemoryServer } from 'mongodb-memory-server';
import { Test } from '@nestjs/testing';
import { MongooseModule } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { getConnectionToken } from '@nestjs/mongoose';
import { UsersMongoModule } from '../../infrastructure/modules/users-mongo.module';
import { MongooseUserRepositoryAdapter } from '../../infrastructure/adapters/mongoose-user-repository.adapter';

describe('MongooseUserRepositoryAdapter (integration)', () => {
  let mongod: MongoMemoryServer;
  let app: any;
  let adapter: MongooseUserRepositoryAdapter;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();

    const moduleRef = await Test.createTestingModule({
      imports: [MongooseModule.forRoot(uri), UsersMongoModule]
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();

    adapter = moduleRef.get(MongooseUserRepositoryAdapter);
  });

  afterAll(async () => {
    await app.close();
    await mongod.stop();
  });

  it('creates and finds a user', async () => {
  const user = await adapter.create({ name: 'Mongo Test', email: 'mongo@example.com' } as any);
    expect(user).toBeDefined();

    const found = await adapter.findByEmail('mongo@example.com');
    expect(found).not.toBeNull();
    expect(found?.email).toBe('mongo@example.com');
  });
});
