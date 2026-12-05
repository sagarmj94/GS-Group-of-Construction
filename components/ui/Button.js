import Link from "next/link";

const variants = {
  primary:
    "bg-accent text-on-accent hover:opacity-90 focus-visible:ring-primary",
  secondary:
    "bg-primary text-on-primary hover:opacity-90 focus-visible:ring-accent",
  outline:
    "border border-outline-variant bg-transparent text-on-surface hover:bg-surface-container-low focus-visible:ring-accent",
  outlineDark:
    "border border-white/40 bg-white/10 text-white hover:bg-white/20 focus-visible:ring-accent focus-visible:ring-offset-primary",
  ghost:
    "bg-transparent text-on-surface hover:text-accent focus-visible:ring-accent",
  success:
    "bg-success text-on-success hover:opacity-90 focus-visible:ring-success",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  type = "button",
  target,
  rel,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 px-6 py-3 rounded font-label text-label-lg whitespace-nowrap shrink-0 transition-all duration-120 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    const external =
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:");
    if (external) {
      return (
        <a href={href} className={classes} target={target} rel={rel} {...props}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} prefetch className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
