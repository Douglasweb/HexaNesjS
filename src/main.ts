import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');

  // Enable validation globally for DTOs using class-validator
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Optional: Swagger bootstrap if available
  try {
    // Dynamically require to keep dependency optional
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { SwaggerModule, DocumentBuilder } = require('@nestjs/swagger');
    const config = new DocumentBuilder().setTitle('API').setVersion('1.0').build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document);
    console.log('Swagger available at /api/docs');
  } catch (e) {
    // swagger not installed — ignore
  }

  await app.listen(3000);
  console.log('Listening on http://localhost:3000');
}

bootstrap();
