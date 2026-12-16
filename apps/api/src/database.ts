import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import postgres from 'postgres';

export class Database {
  private constructor(readonly db: ReturnType<typeof drizzle>) {}

  static async connect() {
    const passwordFile = process.env.PGPASSWORD_FILE;
    if (!passwordFile && !process.env.PGHOST) return null;

    const password = passwordFile ? (await readFile(passwordFile, 'utf8')).replace(/\n+$/, '') : process.env.PGPASSWORD;
    const client = postgres({ password });
    const db = drizzle(client);
    try {
      await migrate(db, {
        migrationsFolder: fileURLToPath(new URL('../migrations/', import.meta.url)),
      });
      return new Database(db);
    } catch (error) {
      await client.end();
      throw error;
    }
  }

  async onModuleDestroy() {
    await this.db.$client.end();
  }
}
