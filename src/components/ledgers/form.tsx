import { useCreateLedger } from "@app/components/ledgers/use-ledgers";
import { Button } from "@app/components/ui/button";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel
} from "@app/components/ui/field";
import { Input } from "@app/components/ui/input";
import { Spinner } from "@app/components/ui/spinner";
import { Textarea } from "@app/components/ui/textarea";
import { toast } from "@app/components/ui/toast";
import type { LedgerPayload } from "@app/types";
import { formOptions, useForm } from "@tanstack/react-form";

const defaults: LedgerPayload = { name: "", description: "" };

const options = formOptions({
    defaultValues: defaults
});

export function LedgerForm() {
    const mutation = useCreateLedger();

    const form = useForm({
        ...options,
        onSubmit: async ({ value }) => {
            toast.promise(mutation.mutateAsync(value), {
                success: data => `${data} created`,
                error: "error creating",
                loading: "creating"
            });
        }
    });

    return (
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
                                <FieldLabel>Name</FieldLabel>
                                <Input
                                    type="text"
                                    value={field.state.value}
                                    onBlur={field.handleBlur}
                                    onChange={e =>
                                        field.handleChange(e.target.value)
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
                    name="description"
                    children={field => {
                        const isInvalid =
                            field.state.meta.isTouched &&
                            !field.state.meta.isValid;

                        return (
                            <Field data-invalid={isInvalid}>
                                <FieldLabel>Description</FieldLabel>
                                <Textarea
                                    onBlur={field.handleBlur}
                                    onChange={e =>
                                        field.handleChange(e.target.value)
                                    }
                                    rows={4}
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
                    selector={state => [state.canSubmit, state.isSubmitting]}
                    children={([canSubmit, isSubmitting]) => (
                        <Button type="submit" disabled={!canSubmit}>
                            {isSubmitting && (
                                <Spinner data-icon="inline-start" />
                            )}
                            {isSubmitting ? "Creating" : "Create"}
                        </Button>
                    )}
                />
            </FieldGroup>
        </form>
    );
}
