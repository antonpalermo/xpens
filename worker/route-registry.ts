import type { Hono } from "hono";
import type { HonoBindings } from ".";
import LedgerRoutes from "./routes/ledgers";

const routes = [LedgerRoutes];

export default function registerRoutes(app: Hono<HonoBindings>) {
    return routes.forEach((route) => app.route("/", route));
}
