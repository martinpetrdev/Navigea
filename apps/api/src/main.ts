import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './modules/app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  if (typeof process.env.PORT != 'string')
    throw new Error('PORT environment variable is not set');

  await app.listen(process.env.PORT);
}
await bootstrap();
