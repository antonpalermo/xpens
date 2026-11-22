import { env } from 'cloudflare:workers'
import type { Hono } from 'hono'
import type z from 'zod'
import { createDatabase } from '@/database/create-db'
import { INSERT_LEDGER_DTO, ledgers } from '@/database/schemas/ledgers'
import type { HonoBindings } from '@/index'

import { validate } from '@/lib/validator'
import * as HTTPStatus from '@/status-codes'
import * as HTTPPhrases from '@/status-phrases'

async function createLedger(ledger: z.infer<typeof INSERT_LEDGER_DTO>) {
    const db = createDatabase(env.DATABASE)
    return db.insert(ledgers).values(ledger).returning()
}

export default function registerLedgerRoutes(app: Hono<HonoBindings>) {
    app.on(
        ['GET', 'POST'],
        '/ledgers',
        validate('json', INSERT_LEDGER_DTO),
        async ctx => {
            switch (ctx.req.method) {
                case 'GET':
                    break
                case 'POST':
                    try {
                        const payload = ctx.req.valid('json')
                        const ledger = await createLedger(payload)

                        return ctx.json(ledger, HTTPStatus.CREATED)
                    } catch (error) {
                        return ctx.json(
                            { msg: 'unable to create ledger', cause: error },
                            HTTPStatus.INTERNAL_SERVER_ERROR
                        )
                    }
                    break
            }
        }
    )
}
