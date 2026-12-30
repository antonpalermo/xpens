import { Button } from "@app/components/ui/button";
import { authClient } from "@app/libs/auth";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/_dashboard/")({
    component: RouteComponent
});

function RouteComponent() {
    const navigate = useNavigate();

    return (
        <div>
            <Button
                onClick={() => navigate({ from: "/", to: "/create/ledger" })}
            >
                Create
            </Button>

            <Button
                onClick={async () =>
                    await authClient.signOut({
                        fetchOptions: {
                            onSuccess: () => {
                                navigate({ from: "/", to: "/login" });
                            }
                        }
                    })
                }
            >
                Sign Out
            </Button>
        </div>
    );
}
