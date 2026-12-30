import { authClient } from "@app/libs/auth";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth")({
    component: RouteComponent,
    beforeLoad: async () => {
        const session = await authClient.getSession();

        // NOTE: not part of the scope for feature #71 but not sure if we should implement it
        // here since authenticated user will automatically land into '/' henc _dasboard route will
        // handle the redirect to confirm email route
        //
        // TODO: if required then we uncomment.
        // const isEmailConfirmed = session.data?.user.emailVerified === true;

        // if (!isEmailConfirmed) {
        //     throw redirect({ to: "/email-confirmation" });
        // }

        if (session.data) {
            throw redirect({
                to: "/"
            });
        }
    }
});

function RouteComponent() {
    return <Outlet />;
}
