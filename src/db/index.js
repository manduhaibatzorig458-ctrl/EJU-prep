import "server-only";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "./schema";

let databaseClient;

export function getDatabase() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required for mock exam database access.");
  }

  if (!databaseClient) {
    const postgresClient = postgres(databaseUrl, { max: 1, prepare: false });
    databaseClient = drizzle(postgresClient, { schema });
  }

  return databaseClient;
}
