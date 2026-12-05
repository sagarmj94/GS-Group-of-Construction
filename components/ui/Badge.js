export default function Badge({ children, tone = "neutral", className = "" }) {
  const tones = {
    neutral: "bg-surface-container text-on-surface-variant",
    accent: "bg-accent-subtle text-on-accent-subtle",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 font-label text-label-md ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
