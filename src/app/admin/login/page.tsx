import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { Logo } from "@/components/ui/Logo";
import { getAdminSession } from "@/lib/firebase/session";

async function RedirectIfAuthenticated() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }
  return null;
}

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-pearl px-4 py-12">
      <Suspense fallback={null}>
        <RedirectIfAuthenticated />
      </Suspense>

      <div className="flex w-full max-w-md flex-col gap-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <Logo tone="light" size="md" />
          <h1 className="font-display text-3xl font-semibold text-ink">
            Admin sign in
          </h1>
          <p className="text-sm text-ink/70">
            Authorized RANGAT Digital accounts only.
          </p>
        </div>

        <AdminLoginForm />

        <Link
          href="/"
          className="text-center text-sm font-medium text-ink/70 underline underline-offset-4 hover:text-ink"
        >
          ← Back to website
        </Link>
      </div>
    </div>
  );
}
