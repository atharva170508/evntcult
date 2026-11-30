import { cn } from "@/lib/utils";
import { Entrance } from "@/components/motion/MaskedLines";

const PILL = { mint: "bg-mint", coral: "bg-coral", sun: "bg-sunny", violet: "bg-violet text-white" } as const;

/**
 * Page masthead: Instrument Serif heading (wrap one word in <em> for the italic accent), an
 * optional mint or coral pill eyebrow, a one-line muted subtitle, pill actions on the right.
 */
export function PageHero({
  eyebrow,
  eyebrowTone = "mint",
  title,
  sub,
  actions,
  className,
}: {
  eyebrow?: React.ReactNode;
  eyebrowTone?: keyof typeof PILL;
  title: React.ReactNode;
  sub?: React.ReactNode;
  actions?: React.ReactNode;
  marquee?: string[];
  className?: string;
}) {
  return (
    <header
      className={cn(
        "flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-b border-line pb-7 pt-6 md:pb-8 md:pt-10",
        className,
      )}
    >
      <Entrance delay={0.04} className="min-w-0 max-w-3xl">
        {eyebrow && (
          <p className={cn("mb-3 inline-flex rounded-full px-3 py-1 text-[13px] font-medium text-[#1A1033]", PILL[eyebrowTone])}>
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-display-xl text-ink">{title}</h1>
        {sub && <div className="mt-3 text-[16px] text-ink-muted">{sub}</div>}
      </Entrance>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </header>
  );
}
