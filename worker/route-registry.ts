import type { Hono } from "hono";
import LedgerRoutes from "./routes/ledgers";
import type { HonoBindings } from ".";

const routes = [LedgerRoutes];

export default function registerRoutes(app: Hono<HonoBindings>) {
    return routes.forEach((route) => app.route("/", route));
}
