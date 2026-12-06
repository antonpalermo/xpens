import { Hono } from "hono";

import { createDatabase, type DrizzleDB } from "./db/create-db";
import registerRoutes from "./route-registry";

import * as HTTPStatusCodes from "./status-codes";
import * as HTTPStatusPhrases from "./status-phrases";

export type HonoBindings = {
    Bindings: CloudflareBindings;
    Variables: {
        db: DrizzleDB;
    };
};

const app = new Hono<HonoBindings>({ strict: true }).basePath("/api");

registerRoutes(app);

app.use(async c => {
    const db = createDatabase(c.env.DB);
    c.set("db", db);
});

app.notFound(c => {
    return c.json(
        { status: HTTPStatusPhrases.NOT_FOUND, message: "failed" },
        HTTPStatusCodes.NOT_FOUND
    );
});

app.onError((err, c) => {
    console.log(err); // improve logging here.
    return c.json(
        {
            status: HTTPStatusPhrases.INTERNAL_SERVER_ERROR,
            message: "failed"
        },
        HTTPStatusCodes.INTERNAL_SERVER_ERROR
    );
});

export default app;
