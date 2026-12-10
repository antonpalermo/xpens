import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { createInsertSchema, createSelectSchema } from "drizzle-orm/zod";
import { z } from "zod";

import nanoid from "../../libs/nanoid";

export const ledgers = sqliteTable(
    "ledgers",
    {
        id: text("id")
            .primaryKey()
            .$defaultFn(() => nanoid()),
        name: text("name").notNull(),
        description: text("description"),
        createdAt: integer("created_at", { mode: "timestamp_ms" })
            .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
            .notNull(),
        updatedAt: integer("updated_at", { mode: "timestamp_ms" })
            .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
            .$onUpdate(() => /* @__PURE__ */ new Date())
            .notNull(),
    },
    (table) => [index("ledgers_id_index").on(table.id)],
);

export const InsertLedgerDTO = createInsertSchema(ledgers, {
    name: z.string().min(3).max(250),
});

export const SelectLedgerDTO = createSelectSchema(ledgers, {
    id: z.string(),
    name: z.string(),
    description: z.string().optional(),
});
