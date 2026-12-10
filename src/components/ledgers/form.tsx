import { formOptions, useForm } from "@tanstack/react-form";
import { useCreateLedger } from "./use-ledgers";

import type { LedgerPayload } from "../../types";

const defaults: LedgerPayload = { name: "" };

const options = formOptions({
    defaultValues: defaults,
});

export function LedgerForm() {
    const mutation = useCreateLedger();

    const form = useForm({
        ...options,
        onSubmit: async ({ value }) => {
            await mutation.mutateAsync(value);
        },
    });

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                form.handleSubmit();
            }}
        >
            <form.Field
                name="name"
                children={(fields) => (
                    <>
                        <input
                            type="text"
                            value={fields.state.value}
                            onBlur={fields.handleBlur}
                            onChange={(e) =>
                                fields.handleChange(e.target.value)
                            }
                        />
                    </>
                )}
            />
            <form.Subscribe
                selector={(state) => [state.canSubmit, state.isSubmitting]}
                children={([canSubmit, isSubmitting]) => (
                    <button type="submit" disabled={!canSubmit}>
                        {isSubmitting ? "..." : "Create"}
                    </button>
                )}
            />
        </form>
    );
}
