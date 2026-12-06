import { defineConfig } from "drizzle-kit";

export default defineConfig({
    out: "./.migrations",
    schema: "./worker/db/schemas/*",
    dialect: "sqlite",
    driver: "d1-http"
});
