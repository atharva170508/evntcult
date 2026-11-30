import { cn } from "@/lib/utils";

/** Minimal editorial single-stroke pass seal for compact marks. */
export function BrandMark({
  className,
  tone,
}: {
  className?: string;
  tone?: "brand" | "ink" | "white";
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={cn(
        "shrink-0",
        tone === "white" ? "text-white" : tone === "ink" ? "text-[#1A1033]" : "text-violet",
        className,
      )}
      aria-hidden
    >
      <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="14" cy="14" r="4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M14 3v4M14 21v4M3 14h4M21 14h4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Lowercase Instrument Serif italic wordmark in aubergine ink (white on violet blocks). */
export function BrandLogo({
  className,
  tone = "brand",
}: {
  className?: string;
  tone?: "brand" | "ink" | "white";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline font-display italic tracking-[-0.02em] leading-none",
        tone === "white" ? "text-white" : tone === "ink" ? "text-[#1A1033]" : "text-ink",
        className,
      )}
    >
      evntcult
    </span>
  );
}

/** App icon tile: violet square with a white pass emblem. */
export function BrandTile({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={cn("shrink-0", className)} role="img" aria-label="EvntCult">
      <rect width="64" height="64" rx="16" fill="#4B2BD6" />
      <circle cx="32" cy="32" r="17" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="32" cy="32" r="6" stroke="#FFFFFF" strokeWidth="1.8" />
      <path d="M32 15v6M32 43v6M15 32h6M43 32h6" stroke="#FFFFFF" strokeWidth="1.8" />
    </svg>
  );
}
