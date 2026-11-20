import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default function Home() {
    return (
        <Suspense fallback={null}>
            <HomeContent />
        </Suspense>
    );
}

async function HomeContent() {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
        redirect("/sign-in");
    }

    return (
        <main className="flex flex-col items-start gap-4 p-6">
            <h1>Hello world</h1>
            <p>{session.user.email}</p>
            <form
                action={async () => {
                    "use server";

                    await auth.api.signOut({ headers: await headers() });
                    redirect("/sign-in");
                }}
            >
                <button type="submit" className="rounded border px-4 py-2">
                    Sign out
                </button>
            </form>
        </main>
    );
}
