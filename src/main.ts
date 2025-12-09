import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // chamando as validacoes que foram feitas no create-developer por meio de pacotes
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
  }),
);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
