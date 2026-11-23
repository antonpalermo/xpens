import { env } from 'cloudflare:workers'
import type { Hono } from 'hono'
import type z from 'zod'
import type { HonoBindings } from '@/index'

import * as HTTPStatus from '@/status-codes'

// import * as HTTPPhrases from "@/status-phrases"

import { createDatabase } from '@/database/create-db'
import { INSERT_LEDGER_DTO, ledgers } from '@/database/schemas/ledgers'
import { validate } from '@/lib/validator'

const db = createDatabase(env.DATABASE)

async function createLedger(ledger: z.infer<typeof INSERT_LEDGER_DTO>) {
    return await db.insert(ledgers).values(ledger).returning()
}

async function getLedgers() {
    return await db.select().from(ledgers)
}

export default function registerLedgerRoutes(app: Hono<HonoBindings>) {
    app.get('/ledgers', async c => {
        const ledgers = await getLedgers()
        return c.json(ledgers, HTTPStatus.OK)
    })

    app.post('/ledgers', validate('json', INSERT_LEDGER_DTO), async ctx => {
        const payload = ctx.req.valid('json')
        const ledger = await createLedger(payload)

        return ctx.json(ledger, HTTPStatus.CREATED)
    })
}
