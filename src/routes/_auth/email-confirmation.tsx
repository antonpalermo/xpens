import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth/email-confirmation")({
    component: RouteComponent
});

function RouteComponent() {
    return <div>Please confirm your email first</div>;
}
