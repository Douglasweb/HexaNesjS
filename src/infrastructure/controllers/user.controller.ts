import { Controller, Post, Body, Get, Param, Inject, HttpCode } from '@nestjs/common';
import { ApiTags, ApiCreatedResponse, ApiOkResponse } from '@nestjs/swagger';
import { CreateUserDTO } from '../../application/user/dtos/create-user.dto';
import { CreateUserUseCase } from '../../application/user/use-cases/create-user.usecase';
import { DI_TOKENS } from '../../shared/constants/di.tokens';
import { UserRepositoryPort } from '../../domain/user/ports/user-repository.port';
import { UserMapper } from '../mappers/user.mapper';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    @Inject(DI_TOKENS.UserRepository)
    private readonly userRepo: UserRepositoryPort
  ) {}

  @Post()
  @HttpCode(201)
  @ApiCreatedResponse({ description: 'User created' })
  async create(@Body() dto: CreateUserDTO) {
    const user = await this.createUserUseCase.execute(dto);
    return UserMapper.toDTO(user);
  }

  @Get(':id')
  @ApiOkResponse({ description: 'User found' })
  async findOne(@Param('id') id: string) {
    const user = await this.userRepo.findById(id);
    if (!user) return { status: 404 };
    return UserMapper.toDTO(user);
  }
}
