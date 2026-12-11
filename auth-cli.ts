import { createAuth } from "./worker/libs/auth";
import { createDatabase } from "./worker/db/create-db";

const placeholderD1 = {} as D1Database;
const db = createDatabase(placeholderD1);

export const auth = createAuth(db, {
    BETTER_AUTH_URL: "http://localhost:5173",
    BETTER_AUTH_SECRET: "cli-schema-generation-placeholder-secret-value-32",
} as CloudflareBindings);
