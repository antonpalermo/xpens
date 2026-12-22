import { Toaster } from "@app/components/ui/toast";
import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

function RootLayout() {
    return (
        <>
            <Outlet />
            <Toaster />
            <TanStackRouterDevtools />
        </>
    );
}

export const Route = createRootRoute({ component: RootLayout });
