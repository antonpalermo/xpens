import { Hono } from "hono";

import { db } from "./db/instance";
import { createAuth } from "./libs/auth";

import registerRoutes from "./route-registry";

import * as HTTPStatusCodes from "./status-codes";
import * as HTTPStatusPhrases from "./status-phrases";

export type HonoBindings = {
    Bindings: CloudflareBindings;
};

const app = new Hono<HonoBindings>({ strict: true }).basePath("/api");

app.on(["POST", "GET"], "/auth/*", (c) => {
    const auth = createAuth(db, c.env);
    return auth.handler(c.req.raw);
});

registerRoutes(app);

app.notFound((c) => {
    return c.json(
        { status: HTTPStatusPhrases.NOT_FOUND, message: "failed" },
        HTTPStatusCodes.NOT_FOUND,
    );
});

app.onError((err, c) => {
    console.log(err); // improve logging here.
    return c.json(
        {
            status: HTTPStatusPhrases.INTERNAL_SERVER_ERROR,
            message: "failed",
        },
        HTTPStatusCodes.INTERNAL_SERVER_ERROR,
    );
});

export default app;
