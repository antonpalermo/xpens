import { drizzle } from "drizzle-orm/d1";

export type DB = ReturnType<typeof createDatabase>;

export function createDatabase(db: D1Database) {
    return drizzle(db);
}
