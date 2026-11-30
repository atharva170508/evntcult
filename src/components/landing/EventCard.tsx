import Link from "next/link";
import { EventArt } from "@/components/ui/EventArt";
import { formatINR } from "@/lib/money";
import { cn, fmtDate, fmtTime } from "@/lib/utils";
import type { EventSummary } from "@/lib/data/types";

export function seatState(
  e: Pick<EventSummary, "capacity" | "registered" | "startsAt" | "endsAt">,
  now = new Date(),
) {
  if (+now >= +e.endsAt) return "ended" as const;
  if (+e.startsAt <= +now && +now < +e.endsAt) return "live" as const;
  if (e.capacity && e.registered >= e.capacity) return "full" as const;
  if (e.capacity && e.registered / e.capacity >= 0.8) return "filling" as const;
  return "open" as const;
}

export const CATEGORY_NAME: Record<string, string> = {
  TECH: "Tech",
  CULTURAL: "Music & culture",
  SPORTS: "Sports",
  GAMING: "Gaming",
  WORKSHOP: "Workshop",
  TALK: "Talk",
  PARTY: "Night out",
};

/** Category pill colours: flat mint, coral, sun and violet, always with ink text except violet. */
export const CATEGORY_PILL: Record<string, string> = {
  TECH: "bg-violet text-white",
  CULTURAL: "bg-coral text-[#1A1033]",
  SPORTS: "bg-mint text-[#1A1033]",
  GAMING: "bg-sunny text-[#1A1033]",
  WORKSHOP: "bg-mint text-[#1A1033]",
  TALK: "bg-sunny text-[#1A1033]",
  PARTY: "bg-coral text-[#1A1033]",
};

const STATUS_PILL = {
  live: { label: "Live", cls: "bg-mint text-[#1A1033]" },
  filling: { label: "Almost full", cls: "bg-coral text-[#1A1033]" },
  full: { label: "Full", cls: "bg-[#1A1033] text-white" },
} as const;

/** Event card: white, 20px corners, inset 4:3 cover, category and status pills, serif title. */
export function EventCard({ e, rows = false }: { e: EventSummary; rows?: boolean }) {
  const state = seatState(e);
  const left = e.capacity ? Math.max(0, e.capacity - e.registered) : null;
  const status = state === "live" || state === "filling" || state === "full" ? STATUS_PILL[state] : null;
  const price = e.feePaise ? formatINR(e.feePaise) : "Free";
  const when = `${fmtDate(e.startsAt, { weekday: "short", day: "numeric", month: "short" })}, ${fmtTime(e.startsAt)}`;

  const cover = (
    <>
      {e.bannerUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={e.bannerUrl} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-slow ease-out group-hover:scale-[1.03]" />
      ) : (
        <EventArt accent={e.accent} seed={e.id} scrim={false} className="transition-transform duration-slow ease-out group-hover:scale-[1.03]" />
      )}
      {status && (
        <span className={cn("absolute left-3 top-3 z-[2] inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-medium", status.cls)}>
          {state === "live" && <span className="size-1.5 rounded-full bg-[#0F7A4D]" aria-hidden />}
          {status.label}
        </span>
      )}
    </>
  );

  const facts = (
    <>
      <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-[13px] font-medium", CATEGORY_PILL[e.category] ?? "bg-sunken text-ink")}>
        {CATEGORY_NAME[e.category] ?? "Event"}
      </span>
      <h3 className="mt-2.5 line-clamp-2 font-display text-[24px] leading-[1.08] tracking-[-0.01em] text-ink">{e.title}</h3>
      <p className="mt-1.5 truncate text-[14px] tabular-nums text-ink-muted">
        {when}
        {e.venueName ? `, ${e.venueName}` : ""}
      </p>
      <p className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3 text-[14px] tabular-nums">
        <span className="font-semibold text-ink">{price}</span>
        {state === "ended" ? (
          <span className="text-ink-muted">{e.registered} went</span>
        ) : (
          left !== null && state !== "full" && state !== "live" && left <= 50 && <span className="text-ink-muted">{left} left</span>
        )}
      </p>
    </>
  );

  if (rows) {
    return (
      <Link href={`/events/${e.slug}`} className="group flex items-center gap-4 rounded-[20px] outline-offset-4 sm:block">
        <div className="relative aspect-square w-[96px] shrink-0 overflow-hidden rounded-[16px] bg-sunken sm:hidden">{cover}</div>
        <div className="hidden rounded-[20px] border border-line bg-surface p-2.5 transition-colors duration-base hover:border-line-strong sm:block">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-sunken">{cover}</div>
          <div className="px-2 pb-2 pt-3.5">{facts}</div>
        </div>
        <div className="min-w-0 flex-1 sm:hidden">{facts}</div>
      </Link>
    );
  }

  return (
    <Link
      href={`/events/${e.slug}`}
      className="group block rounded-[20px] border border-line bg-surface p-2.5 transition-colors duration-base hover:border-line-strong"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-sunken">{cover}</div>
      <div className="px-2 pb-2 pt-3.5">{facts}</div>
    </Link>
  );
}
