"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { company } from "@/lib/data/company";
import { throttle } from "@/lib/hooks/useThrottle";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/layout/Logo";

const PREFETCH_ROUTES = [
  ...company.nav.map((item) => item.href),
  "/quote",
  "/gallery",
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [pendingHref, setPendingHref] = useState(null);

  useEffect(() => {
    const onScroll = throttle(() => {
      setScrolled(window.scrollY > 12);
    }, 150);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Warm the App Router cache for primary destinations
  useEffect(() => {
    PREFETCH_ROUTES.forEach((href) => {
      try {
        router.prefetch(href);
      } catch {
        // Ignore prefetch failures (offline / unsupported)
      }
    });
  }, [router]);

  useEffect(() => {
    setOpen(false);
    setPendingHref(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const activePath = pendingHref || pathname;

  const isActive = (href) => {
    if (href === "/") return activePath === "/";
    return activePath.startsWith(href);
  };

  const onNavIntent = (href) => {
    if (href === pathname) return;
    setPendingHref(href);
    setOpen(false);
    // Kick prefetch again right before navigation
    try {
      router.prefetch(href);
    } catch {
      // no-op
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-outline-variant bg-surface/95 backdrop-blur-sm transition-shadow duration-120 ease-out ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-gutter-md md:h-20 md:gap-gutter-lg">
        <Logo />

        <nav aria-label="Primary Navigation" className="hidden items-center gap-gutter-xl lg:flex">
          {company.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch
              onPointerDown={() => onNavIntent(item.href)}
              onClick={() => onNavIntent(item.href)}
              className={`font-label text-label-lg transition-colors duration-120 ease-out ${
                isActive(item.href)
                  ? "text-warning"
                  : "text-on-surface hover:text-warning"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <Button href="/quote" className="hidden sm:inline-flex">
            Get a Quote
          </Button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-outline-variant lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`fixed inset-x-0 top-16 z-30 border-b border-outline-variant bg-surface transition-all duration-220 ease-[cubic-bezier(0.2,0,0,1)] lg:hidden ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile Navigation" className="container-page flex flex-col gap-1 py-4">
          {company.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch
              onPointerDown={() => onNavIntent(item.href)}
              onClick={() => onNavIntent(item.href)}
              className={`rounded px-3 py-3 font-label text-label-lg ${
                isActive(item.href)
                  ? "bg-accent-subtle text-on-accent-subtle"
                  : "text-on-surface hover:bg-surface-container-low"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Button href="/quote" className="mt-2 w-full sm:hidden">
            Get a Quote
          </Button>
        </nav>
      </div>

      {open && (
        <button
          type="button"
          className="fixed inset-0 top-16 z-20 bg-primary/40 lg:hidden"
          aria-label="Close menu overlay"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  );
}
