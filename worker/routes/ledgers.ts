import { Hono } from "hono";
import type { HonoBindings } from "..";

const ledgers = new Hono<HonoBindings>({ strict: true }).basePath("/ledgers");

ledgers.get("/", (c) => {
    return c.json({ status: "ok" });
});

ledgers.get("/:id", (c) => {
    const param = c.req.param();

    return c.json({ status: "ok", data: param });
});

ledgers.post("/create", async (c) => {
    return c.json({ status: "ok", data: await c.req.json(), message: "ok" });
});

export default ledgers;
