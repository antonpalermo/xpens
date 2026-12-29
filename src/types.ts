import { InsertUserDTO } from "@worker/db/schemas/auth";
import type {
    InsertLedgerDTO,
    SelectLedgerDTO
} from "@worker/db/schemas/ledgers";
import z from "zod";

export const UserSchema = InsertUserDTO.extend({
    password: z.string(),
    confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    error: "Password does not match"
});

export type UserPayload = z.infer<typeof UserSchema>;

export type Ledger = z.infer<typeof SelectLedgerDTO>;
export type LedgerPayload = z.infer<typeof InsertLedgerDTO>;
