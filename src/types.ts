import type z from "zod";
import type { SelectLedgerDTO } from "../worker/db/schemas/ledgers";

export type Ledger = z.infer<typeof SelectLedgerDTO>;
