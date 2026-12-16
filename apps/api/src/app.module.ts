import { Module } from '@nestjs/common';
import { Database } from './database.js';

@Module({ providers: [{ provide: Database, useFactory: Database.connect }] })
export class AppModule {}
