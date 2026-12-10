import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { json, request } from "../../libs/request";
import type { Ledger, LedgerPayload } from "../../types";

type Response = {
    status: string;
    data: Ledger[];
    message: string;
};

export const LedgerQueryKeys = {
    ledgers: "ledgers" as const,
};

export function useLedgers() {
    const query = useQuery({
        queryKey: [LedgerQueryKeys.ledgers],
        queryFn: async () => await request<Response>("/api/ledgers"),
    });

    return { ...query };
}

export function useCreateLedger() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (data: LedgerPayload) => {
            await request("/api/ledgers/create", json("POST", data));
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: [LedgerQueryKeys.ledgers],
            });
        },
    });
}
