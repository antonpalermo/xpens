export async function request<T>(
    input: RequestInfo | URL,
    init?: RequestInit,
): Promise<T> {
    const response = await fetch(input, {
        ...init,
        headers: init?.body
            ? {
                  "Content-Type": "application/json",
                  ...init.headers,
              }
            : init?.headers,
    });

    if (!response.ok) {
        throw new Error(`internal error: ${init?.method} ${input}`);
    }

    return (await response.json()) as T;
}

export function json(method: string, body?: unknown): RequestInit {
    return {
        method,
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    };
}
