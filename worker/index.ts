import { Hono } from "hono";

import * as HTTPStatusCodes from "./status-codes";
import * as HTTPStatusPhrases from "./status-phrases";

const app = new Hono();

app.get("/api/", (c) => {
    return c.json(
        { status: HTTPStatusPhrases.OK, message: "success" },
        HTTPStatusCodes.OK,
    );
});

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
