import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Buttons. Pills for page and hero actions (md, lg); 12px corners for compact inline ones (sm).
 * `primary` is solid aubergine on cream. `accent` is violet, the register and hero call to action.
 * `light` and `outlineLight` sit on violet or aubergine blocks. Only transform and opacity animate.
 */
const variants = {
  primary: "bg-ink text-canvas hover:opacity-90",
  accent: "whitespace-nowrap bg-violet text-white hover:bg-violet-hover",
  secondary: "border border-ink/20 bg-transparent text-ink hover:bg-sunken",
  ghost: "text-ink-muted hover:bg-sunken hover:text-ink",
  soft: "bg-sunken text-ink hover:bg-mist",
  danger: "border border-ink/20 bg-transparent text-danger hover:bg-danger-soft",
  light: "bg-white text-[#1A1033] hover:opacity-90",
  outlineLight: "border border-white/45 bg-transparent text-white hover:bg-white/10",

  volt: "whitespace-nowrap bg-violet text-white hover:bg-violet-hover",
  brand: "whitespace-nowrap bg-violet text-white hover:bg-violet-hover",
  glass: "bg-sunken text-ink hover:bg-mist",
} as const;

const sizes = {
  sm: "h-9 gap-1.5 rounded-[12px] px-3.5 text-[14px]",
  md: "h-11 gap-2 rounded-full px-5 text-[15px]",
  lg: "h-12 gap-2 rounded-full px-6 text-[16px]",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

export const buttonClass = (
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
) =>
  cn(
    "relative inline-flex select-none items-center justify-center whitespace-nowrap font-medium",
    "ui-press",
    "disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45",
    variants[variant],
    sizes[size],
    className,
  );

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">) {
  return (
    <Link
      href={href}
      className={buttonClass(variant, size, className)}
      {...rest}
    >
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  className,
  children,
  disabled,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}) {
  return (
    <button
      className={buttonClass(variant, size, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && (
        <span className="absolute inset-0 grid place-items-center">
          <Loader2 className="size-4 animate-spin" aria-hidden />
        </span>
      )}
      <span
        className={cn(
          "inline-flex items-center gap-[inherit]",
          loading && "invisible",
        )}
      >
        {children}
      </span>
    </button>
  );
}
