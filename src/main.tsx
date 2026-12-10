import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import "./index.css";

import { App } from "./app.tsx";

const root = document.getElementById("root");
const queryClient = new QueryClient();

if (!root) {
    throw new Error("root elemennt not found");
}

createRoot(root).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <App />
        </QueryClientProvider>
    </StrictMode>,
);
