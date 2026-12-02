import type { DbAdapter } from './db/adapter.js';
import { PostgresAdapter } from './db/postgres.js';
import { SqliteFallbackAdapter } from './db/sqliteFallback.js';

const databaseUrl = process.env.DATABASE_URL?.trim();

export const dbAdapter: DbAdapter = databaseUrl
  ? new PostgresAdapter(databaseUrl)
  : new SqliteFallbackAdapter();

export async function initDatabase(): Promise<void> {
  await dbAdapter.init();
}
