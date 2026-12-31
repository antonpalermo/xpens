import { Button } from "@app/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@app/components/ui/card";
import { Checkbox } from "@app/components/ui/checkbox";
import {
    Field,
    FieldContent,
    FieldError,
    FieldGroup,
    FieldLabel
} from "@app/components/ui/field";
import { Input } from "@app/components/ui/input";
import { Spinner } from "@app/components/ui/spinner";
import { authClient } from "@app/libs/auth";
import type { UserPayload } from "@app/types";
import { formOptions, useForm } from "@tanstack/react-form";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth/login")({
    component: RouteComponent
});

const defaults: Pick<UserPayload, "email" | "password"> & {
    rememberMe: boolean;
} = {
    email: "",
    password: "",
    rememberMe: false
};

const options = formOptions({
    defaultValues: defaults
});

function RouteComponent() {
    const navigate = useNavigate();

    const form = useForm({
        ...options,
        onSubmit: async ({ value }) => {
            await authClient.signIn.email(
                { ...value },
                {
                    onSuccess: () => {
                        // NOTE: not part of feat #71 scope
                        // TODO: uncomment if email is part of the ticket scope.
                        // if (!data.user.emailVerified) {
                        //     navigate({ to: "/email-confirmation" });
                        // }
                        navigate({ to: "/" });
                    },
                    onError: context => {
                        if (context.error.status === 401) {
                            for (const name of ["email", "password"] as const) {
                                form.setFieldMeta(name, prev => ({
                                    ...prev,
                                    isTouched: true,
                                    errorMap: {
                                        ...prev.errorMap,
                                        onSubmit: {
                                            message: "Invalid email or password"
                                        }
                                    }
                                }));
                            }
                        }
                    }
                }
            );
        }
    });

    return (
        <Card className="w-lg mx-auto">
            <CardHeader>
                <CardTitle>Sign In</CardTitle>
                <CardDescription>Sign In to your xpens account</CardDescription>
            </CardHeader>
            <CardContent>
                <form
                    onSubmit={e => {
                        e.preventDefault();
                        e.stopPropagation();
                        form.handleSubmit();
                    }}
                >
                    <FieldGroup>
                        <form.Field
                            name="email"
                            children={field => {
                                const isInvalid =
                                    field.state.meta.isTouched &&
                                    !field.state.meta.isValid;

                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>
                                            Email Address
                                        </FieldLabel>
                                        <Input
                                            id={field.name}
                                            name={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={e =>
                                                field.handleChange(
                                                    e.target.value
                                                )
                                            }
                                            aria-invalid={isInvalid}
                                            placeholder="JaneDoe@example.co"
                                            autoComplete="off"
                                        />
                                    </Field>
                                );
                            }}
                        />
                        <form.Field
                            name="password"
                            children={field => {
                                const isInvalid =
                                    field.state.meta.isTouched &&
                                    !field.state.meta.isValid;

                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel>Password</FieldLabel>
                                        <Input
                                            type="password"
                                            name="password"
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            placeholder="Password"
                                            onChange={e =>
                                                field.handleChange(
                                                    e.target.value
                                                )
                                            }
                                            autoComplete="off"
                                        />
                                        {isInvalid && (
                                            <FieldError
                                                errors={field.state.meta.errors}
                                            />
                                        )}
                                    </Field>
                                );
                            }}
                        />
                        <form.Field
                            name="rememberMe"
                            children={field => (
                                <Field orientation={"horizontal"}>
                                    <Checkbox
                                        checked={field.state.value}
                                        onBlur={field.handleBlur}
                                        onCheckedChange={checked => {
                                            field.handleChange(
                                                checked === true
                                            );
                                        }}
                                    />
                                    <FieldContent>
                                        <FieldLabel>Remember Me</FieldLabel>
                                    </FieldContent>
                                </Field>
                            )}
                        />
                        <form.Subscribe
                            selector={state => [
                                state.canSubmit,
                                state.isSubmitting
                            ]}
                            children={([canSubmit, isSubmitting]) => (
                                <Button type="submit" disabled={!canSubmit}>
                                    {isSubmitting && (
                                        <Spinner data-icon="inline-start" />
                                    )}
                                    Sign In
                                </Button>
                            )}
                        />
                    </FieldGroup>
                </form>
            </CardContent>
        </Card>
    );
}
