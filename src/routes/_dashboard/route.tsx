import { authClient } from "@app/libs/auth";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_dashboard")({
    component: DashboardLayout,
    beforeLoad: async ({ location }) => {
        const session = await authClient.getSession();

        // NOTE: not part of the scope for feature #71
        // TODO: if required then we uncomment.
        // const isEmailConfirmed = session.data?.user.emailVerified === true;

        // if (!isEmailConfirmed) {
        //     throw redirect({ to: "/email-confirmation" });
        // }

        if (!session.data) {
            throw redirect({
                to: "/login",
                search: { redirect: location.href }
            });
        }
    }
});

function DashboardLayout() {
    return <Outlet />;
}
