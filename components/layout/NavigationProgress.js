"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Instant top progress bar on internal link clicks so navigation feels immediate
 * while the App Router finishes fetching the next route.
 */
export default function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const tickRef = useRef(null);
  const hideRef = useRef(null);
  const routeKey = `${pathname}?${searchParams?.toString() || ""}`;

  useEffect(() => {
    const onPointerDown = (event) => {
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = event.target.closest?.("a[href]");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) return;
      if (
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      ) {
        return;
      }
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) return;
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      ) {
        return;
      }

      clearInterval(tickRef.current);
      clearTimeout(hideRef.current);
      setVisible(true);
      setProgress(18);
      tickRef.current = setInterval(() => {
        setProgress((value) => {
          if (value >= 88) return value;
          return value + Math.max(1.5, (90 - value) * 0.08);
        });
      }, 120);
    };

    document.addEventListener("pointerdown", onPointerDown, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      clearInterval(tickRef.current);
      clearTimeout(hideRef.current);
    };
  }, []);

  useEffect(() => {
    clearInterval(tickRef.current);
    setProgress(100);
    hideRef.current = setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 180);

    return () => clearTimeout(hideRef.current);
  }, [routeKey]);

  if (!visible && progress === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="h-full bg-accent transition-[width,opacity] duration-150 ease-out"
        style={{
          width: `${progress}%`,
          opacity: visible ? 1 : 0,
        }}
      />
    </div>
  );
}
