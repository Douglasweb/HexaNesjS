import { InMemoryUserRepositoryAdapter } from '../../infrastructure/adapters/in-memory-user-repository.adapter';
import { CreateUserUseCase } from '../../application/user/use-cases/create-user.usecase';
import { CreateUserDTO } from '../../application/user/dtos/create-user.dto';

describe('CreateUserUseCase (unit)', () => {
  it('creates a user and persists it', async () => {
    const repo = new InMemoryUserRepositoryAdapter();
    const uc = new CreateUserUseCase(repo as any);

    const dto: CreateUserDTO = { name: 'Jane', email: 'jane@example.com' };
    const user = await uc.execute(dto);

    const found = await repo.findById(user.id);
    expect(found).not.toBeNull();
    expect(found?.email).toBe(dto.email);
  });
});
