import type { Hono } from 'hono'
import type { HonoBindings } from '@/index'

import registerLedgerRoutes from '@/routes/ledgers'

// just for cleaner index?
export default function registerRoutes(app: Hono<HonoBindings>) {
    registerLedgerRoutes(app)
}
