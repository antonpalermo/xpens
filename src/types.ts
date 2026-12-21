import type {
    InsertLedgerDTO,
    SelectLedgerDTO
} from "@worker/db/schemas/ledgers";
import type z from "zod";

export type Ledger = z.infer<typeof SelectLedgerDTO>;
export type LedgerPayload = z.infer<typeof InsertLedgerDTO>;
