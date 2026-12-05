import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { company } from "@/lib/data/company";

export default function Logo({
  href = "/",
  tone = "light",
  className = "",
  showLink = true,
}) {
  const isDark = tone === "dark";

  const mark = (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded ${
          isDark ? "bg-surface/10 text-on-primary" : "bg-primary text-on-primary"
        }`}
        aria-hidden="true"
      >
        <Icon name="architecture" className="text-accent text-headline-sm" />
      </span>
      <span className="flex flex-col">
        <span
          className={`font-headline text-title-lg leading-none ${
            isDark ? "text-on-primary" : "text-on-surface"
          }`}
        >
          GS Group of Construction
        </span>
      </span>
    </span>
  );

  if (!showLink) return mark;

  return (
    <Link
      href={href}
      prefetch
      className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      aria-label={company.name}
    >
      {mark}
    </Link>
  );
}
