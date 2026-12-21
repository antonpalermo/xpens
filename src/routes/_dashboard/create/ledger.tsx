import { LedgerForm } from "@app/components/ledgers/form";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@app/components/ui/card";
import {
    Heading,
    HeadingDescription,
    HeadingTitle
} from "@app/components/ui/heading";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_dashboard/create/ledger")({
    component: RouteComponent
});

function RouteComponent() {
    return (
        <div className="w-full h-screen flex items-center justify-center">
            <Card className="w-xl">
                <CardHeader>
                    <CardTitle>Create new ledger</CardTitle>
                    <CardDescription>
                        Set up a new ledger to organize and track your financial
                        transactions. Provide the necessary details below to
                        create and manage your ledger effectively.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <LedgerForm />
                </CardContent>
            </Card>
        </div>
    );
}
