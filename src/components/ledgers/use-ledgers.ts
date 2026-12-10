import { useQuery } from "@tanstack/react-query";
import { request } from "../../libs/request";
import type { Ledger } from "../../types";

type Response = {
    status: string;
    data: Ledger[];
    message: string;
};

export function useLedgers() {
    const query = useQuery({
        queryKey: ["ledgers"],
        queryFn: async () => await request<Response>("/api/ledgers"),
    });

    return { ...query };
}
