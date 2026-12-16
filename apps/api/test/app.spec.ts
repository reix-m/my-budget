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

test('when the database password file is missing, startup should fail', async () => {
  const previous = process.env.PGPASSWORD_FILE;
  process.env.PGPASSWORD_FILE = '/dev/null/missing';
  try {
    await expect(NestFactory.create(AppModule, { logger: false, abortOnError: false })).rejects.toMatchObject({
      code: 'ENOTDIR',
    });
  } finally {
    if (previous === undefined) delete process.env.PGPASSWORD_FILE;
    else process.env.PGPASSWORD_FILE = previous;
  }
});
