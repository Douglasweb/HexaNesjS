# HexaNesjS — NestJS + Hexagonal (Ports & Adapters) + Clean Architecture

Este repositório contém uma estrutura inicial para projetos NestJS aplicando Arquitetura Hexagonal (Ports & Adapters) combinada com Clean Architecture e DDD.

Principais pastas e responsabilidades

- src/domain/ — Entidades, Value Objects, Aggregates e Ports (interfaces). Não contém dependências de frameworks.
- src/application/ — Casos de uso (use-cases/interactors), DTOs e regras de negócio puras. Depende apenas de domain.
- src/infrastructure/ — Adapters concretos (controllers, repositories, mappers, datasources). Usa NestJS e conecta application <-> domain.
- src/shared/ — Módulos e utilitários (config, DI tokens, logger, etc.).

Exemplo mínimo (User)

- `UserEntity` (domain) — representação do modelo em memória.
- `UserRepositoryPort` (domain) — porta (interface) usada pela aplicação.
- `CreateUserUseCase` (application) — caso de uso que cria um usuário.
- `InMemoryUserRepositoryAdapter` (infrastructure) — repositório concreto implementando a porta.
- `UserController` (infrastructure) — controller HTTP que usa o caso de uso.

DI e Wiring

O wiring é feito no módulo do Nest (`AppModule`) onde vinculamos tokens de injeção (`DI_TOKENS.UserRepository`) à implementação concreta (`InMemoryUserRepositoryAdapter`). Use esse padrão para trocar adapters (Prisma, Mongo) sem tocar na camada de domínio ou aplicação.

Como adicionar um novo caso de uso

1. Criar o DTO em `src/application/<context>/dtos`.
2. Implementar o UseCase em `src/application/<context>/use-cases` dependendo apenas de portas do domain.
3. Criar (ou reutilizar) um adapter em `src/infrastructure/adapters` implementando a porta.
4. Registrar o provider no `AppModule` (ou módulo do contexto) usando o token apropriado.

Extras

- Arquivo `src/infrastructure/prisma/prisma-user-repository.adapter.ts` como placeholder para integração com Prisma.
- Swagger, ValidationPipe, ConfigModule e Event Bus podem ser adicionados no `shared/` e no `main.ts` com validações e decoradores padrão.

Atualizações neste esqueleto

- Foi adicionado um `UsersModule` em `src/infrastructure/modules/users.module.ts` para demonstrar organização por domínio/contexto.
- `main.ts` habilita `ValidationPipe` global (usa `class-validator`/`class-transformer`) e tenta registrar `Swagger` opcionalmente se `@nestjs/swagger` estiver instalado.

Para usar validação e o Swagger:

1. Instale as dependências:

```powershell
npm install class-validator class-transformer @nestjs/swagger swagger-ui-express
```

2. O ValidationPipe já está ativo globalmente (ver `src/main.ts`).

Rodando testes de integração com Mongo em memória

Este repositório inclui um teste de integração que usa `mongodb-memory-server` para validar o adapter Mongoose sem depender de um Mongo externo.

Para rodar apenas os testes de integração com Mongo em memória:

```powershell
cd f:\www\HexaNesjS
npm ci
npx jest src/__tests__/integration/mongoose-user-repository.int-spec.ts --runInBand
```

Alternando para `UsersMongoModule` na aplicação (modo dev/prod)

Se quiser que a aplicação use o adapter Mongoose em vez do in-memory durante execução manual, registre o módulo de Mongo no `AppModule` e defina `MONGO_URI` no ambiente:

```ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersMongoModule } from './infrastructure/modules/users-mongo.module';

@Module({
	imports: [
		MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/hexa'),
		UsersMongoModule
	]
})
export class AppModule {}
```

Em PowerShell, para rodar a aplicação apontando para um Mongo local:

```powershell
# definir a variável de ambiente (temporariamente para a sessão):
$env:MONGO_URI = 'mongodb://localhost:27017/hexa'
# iniciar o mongo por exemplo via docker-compose ou serviço local, e depois:
npm run start:dev
```

Se preferir, posso adicionar um `docker-compose.yml` para levantar um serviço Mongo localmente e um script `npm` que inicialize a stack para desenvolvimento.

Testes

- Unit: `src/__tests__/unit` (ex.: `create-user.usecase.spec.ts`)
- Integration: `src/__tests__/integration` (ex.: `user.controller.int-spec.ts`)

Observações finais

O código aqui é propositalmente mínimo e didático. Ele mostra onde colocar cada peça e como as camadas se conectam. Para produção:

- adicionar validações, DTOs com `class-validator`
- usar `ConfigModule` e injetar providers de infra (PrismaClient, Mongoose)
- configurar logging, exceptions, interceptors e testes mais completos
# HexaNesjS