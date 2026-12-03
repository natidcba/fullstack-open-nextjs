import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "./schema";

let database;

export function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured. Add it to .env.local.");
  }
  if (!database) {
    const client = postgres(process.env.DATABASE_URL, { prepare: false });
    database = drizzle(client, { schema });
  }
  return database;
}
