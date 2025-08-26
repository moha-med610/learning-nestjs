import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { rateLimit } from 'express-rate-limit'

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const limiter = rateLimit({
    windowMs: 3 * 60 * 1000,
    limit: 5
  })

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));
  app.setGlobalPrefix('api');
  app.enableCors({
    origin: process.env.CORS_ORIGIN || '*',
  });
  app.use(limiter)

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();