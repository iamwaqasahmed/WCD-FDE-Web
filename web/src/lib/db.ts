import { Pool, type QueryResultRow } from "pg";

let pool: Pool | null = null;

export function databaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set.");
  return url;
}

export function getPool(): Pool {
  if (pool) return pool;
  const url = databaseUrl();
  const local = /localhost|127\.0\.0\.1|@db:/.test(url);
  pool = new Pool({
    connectionString: url,
    max: 5,
    ssl: local ? undefined : { rejectUnauthorized: false },
  });
  return pool;
}

export async function query<T extends QueryResultRow>(text: string, values: unknown[] = []) {
  return getPool().query<T>(text, values);
}
