import { createFileRoute } from "@tanstack/react-router";
import { LedgerForm } from "../../components/ledgers/form";
import { useLedgers } from "../../components/ledgers/use-ledgers";

export const Route = createFileRoute("/_dashboard/")({
    component: RouteComponent,
});

function RouteComponent() {
    const { data: ledgers, isPending, isError } = useLedgers();

    if (isPending) {
        return <span>loading</span>;
    }

    if (isError) {
        return <span>error</span>;
    }

    return (
        <div>
            <h1>Ledgers</h1>
            <LedgerForm />
            {JSON.stringify(ledgers.data)}
        </div>
    );
}
