import 'reflect-metadata';
import { expect, test } from '@jest/globals';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module.js';

test('when the NestJS application is created, it should initialize', async () => {
  const app = await NestFactory.create(AppModule, {
    logger: false,
    abortOnError: false,
  });

  try {
    expect(await app.init()).toBe(app);
  } finally {
    await app.close();
  }
});
