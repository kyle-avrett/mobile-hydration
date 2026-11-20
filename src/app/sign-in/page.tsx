import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import SignInForm from "@/app/sign-in/sign-in-form";

export default function SignInPage() {
    return (
        <Suspense fallback={null}>
            <SignInContent />
        </Suspense>
    );
}

async function SignInContent() {
    const session = await auth.api.getSession({ headers: await headers() });

    if (session) {
        redirect("/");
    }

    return (
        <main className="flex min-h-screen items-center justify-center p-6">
            <SignInForm />
        </main>
    );
}
