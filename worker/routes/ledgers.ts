import { Hono } from "hono";
import type { HonoBindings } from "..";
import {
    InsertLedgerDTO,
    ledgers as ledgerSchema,
} from "../db/schemas/ledgers";
import { db } from "../db/instance";
import { validate } from "../libs/validators";

import * as HTTPStatusCodes from "../status-codes";
import * as HTTPStatusPhrases from "../status-phrases";

const ledgers = new Hono<HonoBindings>({ strict: true }).basePath("/ledgers");

ledgers.get("/", async (c) => {
    try {
        const ledger = await db.select().from(ledgerSchema);

        return c.json(
            {
                status: HTTPStatusPhrases.OK,
                data: ledger,
                message: "success",
            },
            HTTPStatusCodes.OK,
        );
    } catch (error) {
        console.log(error);
        return c.json(
            {
                status: HTTPStatusPhrases.INTERNAL_SERVER_ERROR,
                message: "failed",
            },
            HTTPStatusCodes.INTERNAL_SERVER_ERROR,
        );
    }
});

ledgers.get("/:id", (c) => {
    const param = c.req.param();

    return c.json({ status: "ok", data: param });
});

ledgers.post("/create", validate("json", InsertLedgerDTO), async (c) => {
    const data = c.req.valid("json");

    try {
        const [ledger] = await db.insert(ledgerSchema).values(data).returning();

        return c.json(
            {
                status: HTTPStatusPhrases.CREATED,
                data: ledger,
                message: "success",
            },
            HTTPStatusCodes.CREATED,
        );
    } catch (error) {
        console.log(error);
        return c.json(
            {
                status: HTTPStatusPhrases.INTERNAL_SERVER_ERROR,
                message: "failed",
            },
            HTTPStatusCodes.INTERNAL_SERVER_ERROR,
        );
    }
});

export default ledgers;
