"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { signOutAdmin } from "@/lib/admin/actions";
import { cn } from "@/lib/utils/cn";

const ADMIN_LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/sites", label: "Sites" },
  { href: "/admin/templates", label: "Templates" },
  { href: "/admin/enquiries", label: "Enquiries" },
] as const;

export function AdminShell({
  email,
  children,
}: {
  email: string;
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col bg-pearl text-ink">
      <header className="sticky top-0 z-30 border-b border-mist bg-ink text-white">
        <Container className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-2">
          <div className="flex items-center gap-5">
            <Link
              href="/admin"
              className="rangat-focus-light inline-flex items-center gap-2 rounded-lg"
            >
              <Logo tone="dark" size="sm" />
              <span className="hidden rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white sm:inline">
                Admin
              </span>
            </Link>

            <nav aria-label="Admin navigation" className="flex items-center gap-1">
              {ADMIN_LINKS.map((link) => {
                const isActive =
                  link.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "rangat-focus-light inline-flex min-h-9 items-center rounded-full px-3.5 text-sm font-semibold transition-colors duration-200",
                      isActive
                        ? "bg-white text-ink"
                        : "text-white/80 hover:bg-white/12 hover:text-white",
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-white/70 md:inline">
              {email}
            </span>
            <form action={signOutAdmin}>
              <button
                type="submit"
                className="rangat-focus-light inline-flex min-h-9 items-center rounded-full border border-white/30 px-4 text-xs font-semibold text-white cursor-pointer transition-colors duration-200 hover:bg-white/12"
              >
                Sign out
              </button>
            </form>
          </div>
        </Container>
      </header>

      <main className="flex-1 py-8 sm:py-10">
        <Container>{children}</Container>
      </main>
    </div>
  );
}
