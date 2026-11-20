"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function SignInForm() {
    const router = useRouter();

    const [pending, setPending] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function signIn(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        setPending(true);
        setError(null);

        try {
            const result = await authClient.signIn.email({
                email: String(formData.get("email")),
                password: String(formData.get("password")),
            });

            if (result.error) {
                setError("Sign-in failed. Check your email and password.");
                return;
            }

            router.replace("/");
            router.refresh();
        } catch {
            setError("Sign-in failed. Please try again.");
        } finally {
            setPending(false);
        }
    }

    return (
        <form onSubmit={signIn} className="flex flex-col gap-4">
            <label className="flex flex-col gap-2">
                Email
                <input
                    type="email"
                    name="email"
                    autoComplete="username"
                    required
                    disabled={pending}
                    className="rounded border px-4 py-2"
                />
            </label>
            <label className="flex flex-col gap-2">
                Password
                <input
                    type="password"
                    name="password"
                    autoComplete="current-password"
                    required
                    disabled={pending}
                    className="rounded border px-4 py-2"
                />
            </label>
            <button
                type="submit"
                disabled={pending}
                className="rounded border px-4 py-2 disabled:opacity-50"
            >
                {pending ? "Signing in…" : "Sign in"}
            </button>
            {error && <p role="alert">{error}</p>}
        </form>
    );
}
