"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { buttonClasses } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { NAV_LINKS } from "@/data/site";
import { cn } from "@/lib/utils/cn";

const EASE_RANGAT: readonly [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </>
      ) : (
        <>
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </>
      )}
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 px-3 pt-2.5 sm:px-6 sm:pt-3">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 rounded-[1.35rem] border border-mist/90 bg-white/82 px-4 shadow-[0_14px_34px_-24px_rgba(42,11,22,0.45)] backdrop-blur-md sm:h-17 sm:px-6">
        <Link
          href="/"
          onClick={closeMenu}
          className="inline-flex shrink-0 items-center rounded-lg focus-visible:outline-offset-4"
          aria-label="RANGAT Digital home"
        >
          <Logo tone="light" size="sm" />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href !== "/" &&
              !link.href.startsWith("/#") &&
              pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors duration-200 ease-[cubic-bezier(.22,1,.36,1)]",
                  isActive
                    ? "bg-accent-soft text-ink"
                    : "text-ink/80 hover:bg-mist/70 hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/order"
            className={buttonClasses({
              variant: "primary",
              size: "sm",
              className: "ml-2 min-h-10 px-5",
            })}
          >
            Start yours
          </Link>
        </nav>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-mist bg-white text-ink transition-colors duration-200 ease-[cubic-bezier(.22,1,.36,1)] hover:border-gold md:hidden"
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_RANGAT }}
              onClick={closeMenu}
              aria-hidden="true"
              className="fixed inset-x-0 top-16 bottom-0 z-30 bg-ink/40 backdrop-blur-[2px] md:hidden"
            />
            <motion.nav
              key="mobile-panel"
              id="mobile-nav-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: EASE_RANGAT }}
              className="fixed inset-x-0 top-16 z-40 border-b border-mist bg-pearl px-4 pt-4 pb-6 shadow-lg md:hidden"
            >
              <div className="mx-auto flex max-w-[1200px] flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href !== "/" &&
                    !link.href.startsWith("/#") &&
                    pathname.startsWith(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center rounded-xl px-4 text-base font-semibold transition-colors duration-200 ease-[cubic-bezier(.22,1,.36,1)]",
                        isActive
                          ? "bg-accent-soft text-ink"
                          : "text-ink hover:bg-mist/70",
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  href="/order"
                  onClick={closeMenu}
                  className={buttonClasses({
                    variant: "primary",
                    size: "lg",
                    fullWidth: true,
                    className: "mt-3",
                  })}
                >
                  Start yours
                </Link>
              </div>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
