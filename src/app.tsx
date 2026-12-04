import { useFormStatus } from "react-dom";

export function App() {
    async function submit(formData: FormData) {
        const data = Object.fromEntries(formData);

        const request = await fetch("/api/ledgers/create", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!request) {
            throw new Error("unable to fetch");
        }

        console.log("created", data);
    }

    function SubmitButton() {
        const { pending } = useFormStatus();
        return <button type="submit">{pending ? "Loading" : "Create"}</button>;
    }

    return (
        <div>
            <h1>Ledgers</h1>
            <form action={submit}>
                <input type="text" name="name" id="name" />
                <SubmitButton />
            </form>
        </div>
    );
}
