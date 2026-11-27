import type z from 'zod'
import type { SELECT_LEDGER_DTO } from '../worker/database/schemas/ledgers'

export type Ledger = z.infer<typeof SELECT_LEDGER_DTO>
