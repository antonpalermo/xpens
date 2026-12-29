import { Button } from "@app/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@app/components/ui/card";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel
} from "@app/components/ui/field";
import { Input } from "@app/components/ui/input";
import { Spinner } from "@app/components/ui/spinner";
import { authClient } from "@app/libs/auth";
import { type UserPayload, UserSchema } from "@app/types";
import { formOptions, useForm } from "@tanstack/react-form";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth/register")({
    component: RouteComponent
});

const defaults: UserPayload = {
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
};

const options = formOptions({
    defaultValues: defaults,
    validators: {
        onChange: UserSchema
    }
});

function RouteComponent() {
    const navigate = useNavigate();
    const form = useForm({
        ...options,
        onSubmit: async ({ value }) => {
            const { confirmPassword, ...payload } = value;
            await authClient.signUp.email(
                { ...payload, callbackURL: "/" },
                {
                    onSuccess: () => {
                        // NOTE: not part of feat #71 scope
                        // TODO: uncomment if email is part of the ticket scope.
                        // if (!data.user.emailVerified) {
                        //     navigate({ to: "/email-confirmation" });
                        // }
                        navigate({ to: "/" });
                    }
                }
            );
        }
    });

    return (
        <Card className="w-lg mx-auto">
            <CardHeader>
                <CardTitle>Sign Up</CardTitle>
                <CardDescription>Create a new xpens account</CardDescription>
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
                            name="name"
                            children={field => {
                                const isInvalid =
                                    field.state.meta.isTouched &&
                                    !field.state.meta.isValid;
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>
                                            Fullname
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
                                            placeholder="Jane Doe"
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
                                            placeholder="JDoe@example.co"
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
                            name="password"
                            children={field => {
                                const isInvalid =
                                    field.state.meta.isTouched &&
                                    !field.state.meta.isValid;

                                return (
                                    <Field>
                                        <FieldLabel>Password</FieldLabel>
                                        <Input
                                            type="password"
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={e =>
                                                field.handleChange(
                                                    e.target.value
                                                )
                                            }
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
                            name="confirmPassword"
                            children={field => {
                                const isInvalid =
                                    field.state.meta.isTouched &&
                                    !field.state.meta.isValid;

                                return (
                                    <Field>
                                        <FieldLabel>
                                            Confirm Password
                                        </FieldLabel>
                                        <Input
                                            type="password"
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={e =>
                                                field.handleChange(
                                                    e.target.value
                                                )
                                            }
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
                                    Sign Up
                                </Button>
                            )}
                        />
                    </FieldGroup>
                </form>
            </CardContent>
        </Card>
    );
}
