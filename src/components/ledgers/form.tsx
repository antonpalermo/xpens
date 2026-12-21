import { useCreateLedger } from "@app/components/ledgers/use-ledgers";
import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel
} from "@app/components/ui/field";
import type { LedgerPayload } from "@app/types";
import { formOptions, useForm } from "@tanstack/react-form";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

const defaults: LedgerPayload = { name: "", description: "" };

const options = formOptions({
    defaultValues: defaults
});

export function LedgerForm() {
    const mutation = useCreateLedger();

    const form = useForm({
        ...options,
        onSubmit: async ({ value }) => {
            await mutation.mutateAsync(value);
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
                            {isSubmitting ? "..." : "Create"}
                        </Button>
                    )}
                />
            </FieldGroup>
        </form>
    );
}
