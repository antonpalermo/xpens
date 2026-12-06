import { formOptions, useForm } from "@tanstack/react-form";

type Ledger = {
    name: string;
};

const defaults: Ledger = { name: "" };

const options = formOptions({
    defaultValues: defaults,
});

export function LedgerForm() {
    const form = useForm({
        ...options,
        onSubmit: async ({ value }) => {
            console.log(value);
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
