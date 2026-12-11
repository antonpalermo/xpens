import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";

import type { DB } from "../db/create-db";

import * as schema from "../db/schemas/auth";

export function createAuth(db: DB, env: CloudflareBindings) {
    return betterAuth({
        baseURL: env.BETTER_AUTH_URL,
        secret: env.BETTER_AUTH_SECRET,
        database: drizzleAdapter(db, { schema, provider: "sqlite" }),
    });
}
