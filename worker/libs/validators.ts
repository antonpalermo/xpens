import type { ValidationTargets } from "hono";
import { validator } from "hono/validator";
import type { z } from "zod";

import * as HTTPStatusCodes from "../status-codes";
import * as HTTPStatusPhrases from "../status-phrases";

export function validate<
    T extends keyof ValidationTargets,
    S extends z.ZodObject
>(target: T, schema: S) {
    return validator(target, async (value, c) => {
        const parsed = await schema.safeParseAsync(value);

        if (!parsed.success) {
            return c.json(
                {
                    status: HTTPStatusPhrases.BAD_REQUEST,
                    message: "One or more fields contains error"
                },
                HTTPStatusCodes.BAD_REQUEST
            );
        }

        return parsed.data;
    });
}
