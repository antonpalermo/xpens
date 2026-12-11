import { D1Database } from "better-auth";

import { createAuth } from "./worker/libs/auth";
import { createDatabase } from "./worker/db/create-db";

const placeholderD1 = {} as D1Database;
const db = createDatabase(placeholderD1);

export const auth = createAuth(db);
