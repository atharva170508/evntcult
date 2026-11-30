import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CATEGORY_HUBS } from "@/lib/discovery";
import { brandQr } from "@/lib/qr-art";
import { formatINR } from "@/lib/money";
import { fmtDate, fmtTime } from "@/lib/utils";
import { EventCard } from "./EventCard";
import type { EventSummary } from "@/lib/data/types";

const FLOW = [
  { n: "01", title: "Book in seconds", body: "Pick a night, tap once, and your pass is ready.", share: 35, cls: "bg-coral text-[#1A1033]" },
  { n: "02", title: "Walk in offline", body: "Your QR works at the door even with no signal.", share: 40, cls: "bg-mint text-[#1A1033]" },
  { n: "03", title: "Keep the photos", body: "Every shot you're in lands in your Photo Vault.", share: 25, cls: "bg-violet text-white" },
] as const;

const SHOWCASE = [
  { src: "/images/hero-hall.jpg", title: "Live concerts", href: "/category/cultural" },
  { src: "/images/rooftop-night.jpg", title: "Rooftop nights", href: "/category/party" },
  { src: "/images/stage-spotlight.jpg", title: "Talks and keynotes", href: "/category/talk" },
] as const;

const DOT = ["bg-violet", "bg-coral", "bg-mint", "bg-sunny"] as const;

/** The pass preview in the hero: a tilted, fully coded phone card (no mockup images). */
function PassCutout({ e }: { e: EventSummary | null }) {
  const title = e?.title ?? "Rooftop Sessions";
  const venue = e?.venueName ?? "Skyline Terrace";
  const when = e ? `${fmtDate(e.startsAt, { weekday: "short", day: "numeric", month: "short" })}, ${fmtTime(e.startsAt)}` : "Sat 13 Dec, 8:00 pm";
  const cap = e?.capacity ?? 200;
  const taken = Math.min(cap, e?.registered ?? 142);
  const qr = brandQr(`https://evntcult.caliper.workers.dev/events/${e?.slug ?? ""}`, { accent: "#4B2BD6", ink: "#1A1033", kind: "pass" });
  const paid = Math.round(taken * 0.55);
  const free = Math.round(taken * 0.3);

  return (
    <div className="relative mx-auto w-full max-w-[340px] rotate-2 rounded-[32px] border-4 border-[#1A1033] bg-white p-5 text-[#1A1033] motion-safe:animate-[pass-in_420ms_cubic-bezier(0.22,1,0.36,1)_both]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-2.5 py-1 text-[13px] font-medium">
          <span className="size-1.5 rounded-full bg-[#0F7A4D]" aria-hidden /> On sale
        </span>
        <span className="text-[13px] tabular-nums text-[#5E5670]">{e?.feePaise ? formatINR(e.feePaise) : "Free"}</span>
      </div>
      <p className="mt-4 font-display text-[30px] leading-[1.02]">{title}</p>
      <p className="mt-1.5 text-[14px] tabular-nums text-[#5E5670]">
        {when}, {venue}
      </p>
      <div className="mt-5">
        <div className="flex items-baseline justify-between text-[13px] tabular-nums">
          <span className="font-medium">{taken} going</span>
          <span className="text-[#5E5670]">{cap} seats</span>
        </div>
        <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-[#ECE7DC]" aria-hidden>
          <span className="bg-coral" style={{ width: `${(paid / cap) * 100}%` }} />
          <span className="bg-mint" style={{ width: `${(free / cap) * 100}%` }} />
          <span className="bg-violet" style={{ width: `${((taken - paid - free) / cap) * 100}%` }} />
        </div>
      </div>
      <div className="mt-5 flex items-center gap-4 rounded-[20px] bg-[#F6F3EC] p-3">
        <span className="size-[88px] shrink-0 rounded-[12px] bg-white p-1.5" dangerouslySetInnerHTML={{ __html: qr }} />
        <span className="min-w-0">
          <span className="block text-[13px] text-[#5E5670]">Your pass</span>
          <span className="block font-display text-[22px] leading-tight">Admit one</span>
          <span className="mt-0.5 block tabular-nums text-[12px] text-[#5E5670]">EC 0813</span>
        </span>
      </div>
    </div>
  );
}

/** Logged-out home: violet hero, one statement, the three-step bar, live events, categories, CTA. */
export function TapeLanding({ events }: { events: EventSummary[] }) {
  const lead = events[0] ?? null;

  return (
    <div className="px-3 pb-6 md:px-6">
      <section aria-labelledby="hero-h" className="mx-auto mt-2 max-w-[1200px] overflow-hidden rounded-[32px] bg-violet text-white">
        <div className="grid items-center gap-12 px-6 py-12 md:grid-cols-[1.15fr_1fr] md:px-14 md:py-20">
          <div>
            <p className="inline-flex rounded-full bg-mint px-3 py-1 text-[14px] font-medium text-[#1A1033]">Live events, zero friction</p>
            <h1 id="hero-h" className="mt-6 font-display text-display-2xl">
              Every live night, one <em>pass.</em>
            </h1>
            <p className="mt-5 max-w-[440px] text-[17px] leading-[1.5] text-[#D9D2FF]">
              Find what&apos;s on near you, book in a tap and walk in with your phone.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/events" className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[16px] font-medium text-[#1A1033] transition-opacity duration-fast hover:opacity-90">
                Explore events
              </Link>
              <Link href="/host" className="inline-flex h-12 items-center rounded-full border border-white/45 px-6 text-[16px] font-medium text-white transition-colors duration-fast hover:bg-white/10">
                Host an event
              </Link>
            </div>
          </div>
          <PassCutout e={lead} />
        </div>
      </section>

      <section className="mx-auto max-w-[900px] px-2 py-20 text-center md:py-28">
        <p className="font-display text-[clamp(28px,3.6vw,44px)] leading-[1.15] tracking-[-0.01em] text-ink">
          Built for <em>concerts</em>, <em>workshops</em>, <em>screenings</em>, <em>comedy nights</em> and <em>late nights</em> across your city.
        </p>
      </section>

      <section aria-labelledby="flow-h" className="mx-auto max-w-[1200px] px-2 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="flow-h" className="font-display text-display-xl text-ink">
            One tap, start <em>to finish.</em>
          </h2>
          <p className="max-w-[340px] text-[16px] text-ink-muted">From booking to the photos afterwards, it all lives on one pass.</p>
        </div>
        <div className="mt-10 flex h-16 overflow-hidden rounded-full md:h-20">
          {FLOW.map((f) => (
            <div key={f.n} className={`flex items-center px-5 text-[14px] font-medium md:px-7 md:text-[16px] ${f.cls}`} style={{ width: `${f.share}%` }}>
              <span className="truncate">
                <span className="tabular-nums">{f.n}</span>
                <span className="hidden sm:inline"> · {f.title}</span>
              </span>
            </div>
          ))}
        </div>
        <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-10">
          {FLOW.map((f) => (
            <li key={f.n} className="border-t border-line pt-5">
              <p className="font-display text-[26px] leading-tight text-ink">{f.title}</p>
              <p className="mt-2 text-[16px] text-ink-muted">{f.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="soon-h" className="mx-auto max-w-[1200px] px-2 pt-24 md:px-8 md:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="soon-h" className="font-display text-display-xl text-ink">
            Happening <em>soon</em>
          </h2>
          <Link href="/events" className="inline-flex h-10 items-center gap-1.5 rounded-full border border-ink/20 px-4 text-[14px] font-medium text-ink transition-colors duration-fast hover:bg-sunken">
            All events <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((e) => (
            <li key={e.id}>
              <EventCard e={e} />
            </li>
          ))}
          {SHOWCASE.slice(0, Math.max(0, 3 - events.length)).map((sc) => (
            <li key={sc.src}>
              <Link href={sc.href} className="group block h-full rounded-[20px] border border-line bg-surface p-2.5 transition-colors duration-base hover:border-line-strong">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[14px] bg-sunken">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={sc.src} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-slow ease-out group-hover:scale-[1.03]" />
                </span>
                <span className="block px-2 pb-2 pt-3.5">
                  <span className="inline-flex rounded-full bg-sunken px-2.5 py-0.5 text-[13px] font-medium text-ink">Browse</span>
                  <span className="mt-2.5 block font-display text-[24px] leading-[1.08] text-ink">{sc.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cats-h" className="mx-auto max-w-[1200px] px-2 pt-24 md:px-8 md:pt-32">
        <h2 id="cats-h" className="font-display text-display-xl text-ink">
          Explore by <em>category</em>
        </h2>
        <ul className="mt-8 border-t border-line">
          {CATEGORY_HUBS.map((c, i) => (
            <li key={c.slug} className="border-b border-line">
              <Link href={`/category/${c.slug}`} className="group flex min-h-[72px] items-center gap-5 py-4">
                <span className="w-8 text-[14px] tabular-nums text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className={`size-3 shrink-0 rounded-full ${DOT[i % DOT.length]}`} aria-hidden />
                <span className="flex-1 font-display text-[clamp(24px,2.6vw,32px)] leading-tight text-ink">{c.name}</span>
                <ArrowUpRight className="size-5 shrink-0 text-ink-muted transition-transform duration-fast group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cta-h" className="mx-auto mt-24 max-w-[1200px] rounded-[32px] bg-[#1A1033] px-6 py-16 text-center text-white md:mt-32 md:py-20">
        <h2 id="cta-h" className="mx-auto max-w-[640px] font-display text-display-xl">
          Your next night out <em>starts here.</em>
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/signin?mode=signup" className="inline-flex h-12 items-center rounded-full bg-white px-6 text-[16px] font-medium text-[#1A1033] transition-opacity duration-fast hover:opacity-90">
            Get started
          </Link>
          <Link href="/host" className="inline-flex h-12 items-center rounded-full border border-white/45 px-6 text-[16px] font-medium text-white transition-colors duration-fast hover:bg-white/10">
            Host an event
          </Link>
        </div>
      </section>
    </div>
  );
}
