import { drizzle } from 'drizzle-orm/d1'
import * as schema from './schemas.old'

export type DB = ReturnType<typeof createDatabase>

export function createDatabase(d1: D1Database) {
    return drizzle(d1, { schema })
}
