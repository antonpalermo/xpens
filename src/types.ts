import type z from "zod";
import type {
    SelectLedgerDTO,
    InsertLedgerDTO,
} from "../worker/db/schemas/ledgers";

export type Ledger = z.infer<typeof SelectLedgerDTO>;
export type LedgerPayload = z.infer<typeof InsertLedgerDTO>;
