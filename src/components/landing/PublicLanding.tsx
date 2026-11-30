import Link from "next/link";
import { Bell, Check, Handshake, Images, IndianRupee, MessageCircle, QrCode, ReceiptText, ScanFace, UserPlus } from "lucide-react";
import { EventArt } from "@/components/ui/EventArt";
import { cn } from "@/lib/utils";

/*
 * The logged-out homepage (Halfpenny). Order: hero with a glimpse of the signed-in home → OnePass
 * → Photo Vault → organizers keep 100% → sign up.
 *
 * Privacy: nothing here is real. No event names, dates, venues, people or counts are loaded or
 * shown to visitors; every preview uses made-up sample content and says "Example" on screen.
 * No hosting links: only verified organizers host, and they do it after signing in.
 */

const ctaOnViolet =
  "inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-[16px] font-medium text-aubergine transition-opacity duration-fast hover:opacity-90";
const ghostOnViolet =
  "inline-flex h-12 items-center justify-center rounded-full border border-white/45 px-6 text-[16px] font-medium text-white transition-colors duration-fast hover:bg-white/10";
const ctaPrimary =
  "inline-flex h-12 items-center justify-center rounded-full bg-violet px-6 text-[16px] font-medium text-white transition-colors duration-fast hover:bg-violet-hover";
const ghost =
  "inline-flex h-12 items-center justify-center rounded-full border border-ink/20 px-6 text-[16px] font-medium text-ink transition-colors duration-fast hover:bg-sunken";

/** "Example" tag for anything that imitates real data. */
function ExampleTag({ className }: { className?: string }) {
  return <span className={cn("inline-flex rounded-full bg-sunny px-2.5 py-0.5 text-[12px] font-medium text-aubergine", className)}>Example</span>;
}

/* ── 1. Hero: what EvntCult is, with a glimpse of the signed-in home ─────────────────────────── */

const WEEK = [
  { d: "Mon", n: 0 },
  { d: "Tue", n: 1 },
  { d: "Wed", n: 2, mine: true },
  { d: "Thu", n: 0 },
  { d: "Fri", n: 3, mine: true, picked: true },
  { d: "Sat", n: 2 },
  { d: "Sun", n: 1 },
];

/** A miniature of the signed-in home: greeting, next pass, the week, one live update. Sample content only. */
function DashboardGlimpse() {
  return (
    <figure className="relative mx-auto w-full max-w-[460px]" aria-label="Example of the signed-in home">
      <div className="overflow-hidden rounded-[24px] border border-white/25 bg-canvas text-ink">
        {/* Miniature header */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span className="font-display text-[18px] leading-none tracking-[-0.02em]">evntcult</span>
          <span className="ml-auto" />
          <ExampleTag />
          <span aria-hidden className="grid size-7 place-items-center rounded-full bg-violet text-[11px] font-semibold text-white">
            ZK
          </span>
        </div>

        <div className="space-y-3 p-4">
          <p className="font-display text-[28px] leading-none tracking-[-0.02em]">
            Good evening, <em>Zoya.</em>
          </p>

          {/* Next pass */}
          <div className="flex overflow-hidden rounded-[16px] border border-line bg-surface">
            <div className="relative w-[34%] shrink-0 overflow-hidden">
              <EventArt accent="orange" seed="glimpse-next-pass" scrim={false} />
            </div>
            <div className="min-w-0 flex-1 p-3.5">
              <p className="text-[12px] font-medium text-violet">Your next event · in 2 days</p>
              <p className="mt-0.5 truncate font-display text-[20px] leading-tight">Lantern Night Market</p>
              <p className="text-[12.5px] text-ink-muted">Friday · 7:00 pm</p>
              <div className="mt-2.5 flex items-center gap-2">
                <span className="inline-flex h-8 items-center rounded-full bg-ink px-3 text-[12px] font-medium text-canvas">Show pass</span>
                <span className="font-mono text-[11px] tracking-[0.06em] text-ink-muted">EC 0142</span>
              </div>
            </div>
          </div>

          {/* The week */}
          <div className="rounded-[16px] border border-line bg-surface p-3.5">
            <div className="flex items-baseline justify-between">
              <p className="text-[13.5px] font-medium">This week</p>
              <p className="text-[12px] text-ink-muted">2 yours</p>
            </div>
            <ol className="mt-2.5 grid grid-cols-7 gap-1" aria-hidden>
              {WEEK.map((w) => (
                <li key={w.d} className={cn("flex flex-col items-center gap-1 rounded-[10px] py-2", w.picked ? "bg-violet text-white" : "bg-sunken")}>
                  <span className="text-[11px]">
                    <span className="sm:hidden">{w.d[0]}</span>
                    <span className="hidden sm:inline">{w.d}</span>
                  </span>
                  <span className="flex h-1.5 gap-0.5">
                    {Array.from({ length: w.n }, (_, i) => (
                      <span key={i} className={cn("size-1.5 rounded-full", w.picked ? "bg-white" : w.mine && i === 0 ? "bg-violet" : "bg-ink/25")} />
                    ))}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* A live update */}
          <div className="flex items-start gap-3 rounded-[16px] bg-mint px-3.5 py-3 text-aubergine">
            <Bell className="mt-0.5 size-4 shrink-0" aria-hidden />
            <p className="text-[13px] leading-snug">
              <span className="font-medium">Venue changed.</span> Lantern Night Market moves to the North Lawn, 7:30 pm.
            </p>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">An example of the EvntCult home after you sign in, with made-up events and names.</figcaption>
    </figure>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-h" className="mx-auto mt-2 max-w-[1200px] overflow-hidden rounded-[32px] bg-violet text-white">
      <div className="grid items-center gap-12 px-6 py-12 md:grid-cols-[1.05fr_1fr] md:px-14 md:py-20">
        <div>
          <p className="inline-flex rounded-full bg-mint px-3 py-1 text-[14px] font-medium text-aubergine">Free to join</p>
          <h1 id="hero-h" className="mt-6 font-display text-display-2xl">
            All your events, <em>in one place.</em>
          </h1>
          <p className="mt-5 max-w-[460px] text-[17px] leading-[1.5] text-violet-muted">
            EvntCult finds what&apos;s on, books your seat in a tap, gets you in with a scan, keeps you posted when plans change and brings your
            photos home afterwards.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/signin?mode=signup" className={ctaOnViolet}>
              Sign up free
            </Link>
            <Link href="/signin" className={ghostOnViolet}>
              Log in
            </Link>
          </div>
        </div>
        <DashboardGlimpse />
      </div>
    </section>
  );
}

/* ── 2. OnePass ──────────────────────────────────────────────────────────────────────────────── */

const ONEPASS_STEPS = [
  { icon: UserPlus, title: "Sign up once", body: "One account and one pass. No new login, ticket or app for each event." },
  { icon: Check, title: "Register in a tap", body: "Your details are already on your pass, so booking a seat takes one tap." },
  { icon: QrCode, title: "Walk in with a scan", body: "Show the same QR at every door. It works even with no signal." },
  { icon: Bell, title: "Get live updates", body: "Time or venue changed? You hear about it right away, by notification, email or WhatsApp." },
  { icon: MessageCircle, title: "Ask when you need to", body: "Questions go on the event's wall, and the host's announcements come straight to you." },
] as const;

function OnePass() {
  return (
    <section id="onepass" aria-labelledby="onepass-h" className="mx-auto max-w-[1200px] scroll-mt-24 px-2 pt-24 md:px-8 md:pt-32">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <p className="inline-flex rounded-full bg-coral px-3 py-1 text-[14px] font-medium text-aubergine">OnePass</p>
          <h2 id="onepass-h" className="mt-5 font-display text-display-xl text-ink">
            One pass for <em>every event.</em>
          </h2>
          <p className="mt-4 max-w-[440px] text-[17px] leading-[1.55] text-ink-2">
            OnePass is your event ID. It goes with you from sign-up to the door and after, so there&apos;s nothing to juggle: no stack of tickets, no
            screenshots, no new app each time.
          </p>

          {/* The pass itself, drawn in code */}
          <div className="mt-10 max-w-[340px] -rotate-1 overflow-hidden rounded-[24px] border border-line-strong bg-surface" aria-label="Example OnePass">
            <div className="flex items-center justify-between bg-aubergine px-5 py-3 text-white">
              <span className="text-[13px] text-white/75">OnePass</span>
              <ExampleTag />
            </div>
            <div className="flex items-center gap-4 p-5">
              <span className="grid size-[84px] shrink-0 place-items-center rounded-[12px] bg-sunken" aria-hidden>
                <QrCode className="size-12 text-ink" strokeWidth={1.3} />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[24px] leading-tight text-ink">Admit one</span>
                <span className="mt-0.5 block text-[13px] text-ink-muted">Any event you&apos;ve joined</span>
                <span className="mt-1 block font-mono text-[12px] tracking-[0.06em] text-ink-muted">EC 0813</span>
              </span>
            </div>
          </div>
        </div>

        <ol className="relative space-y-0 border-l border-line pl-7 md:pl-9">
          {ONEPASS_STEPS.map((s, i) => (
            <li key={s.title} className="relative pb-8 last:pb-0">
              <span
                className={cn(
                  "absolute -left-[46px] top-0 grid size-9 place-items-center rounded-full border md:-left-[54px] md:size-10",
                  i === 0 ? "border-violet bg-violet text-white" : "border-line-strong bg-surface text-ink",
                )}
                aria-hidden
              >
                <s.icon className="size-4" />
              </span>
              <p className="text-[13px] font-medium tabular-nums text-ink-muted">Step {i + 1}</p>
              <h3 className="mt-0.5 font-display text-[26px] leading-tight text-ink">{s.title}</h3>
              <p className="mt-1.5 max-w-[460px] text-[16px] text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── 3. Photo Vault ──────────────────────────────────────────────────────────────────────────── */

const TILES: { accent: string; you?: boolean }[] = [
  { accent: "violet" }, { accent: "orange", you: true }, { accent: "teal" }, { accent: "pink" },
  { accent: "blue", you: true }, { accent: "green" }, { accent: "red" }, { accent: "violet", you: true },
  { accent: "teal" }, { accent: "orange" }, { accent: "pink", you: true }, { accent: "blue" },
];

function PhotoVault() {
  return (
    <section id="vault" aria-labelledby="vault-h" className="mx-auto max-w-[1200px] scroll-mt-24 px-2 pt-24 md:px-8 md:pt-32">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        {/* Example grid: the photos you're in are picked out */}
        <figure className="order-2 lg:order-1" aria-label="Example Photo Vault">
          <div className="rounded-[24px] border border-line bg-surface p-3 md:p-4">
            <div className="mb-3 flex items-center justify-between gap-3 px-1">
              <p className="text-[14px] font-medium text-ink">248 photos · 4 of you</p>
              <ExampleTag />
            </div>
            <ul className="grid grid-cols-4 gap-2" aria-hidden>
              {TILES.map((t, i) => (
                <li key={i} className={cn("relative aspect-square overflow-hidden rounded-[10px]", t.you && "ring-2 ring-violet ring-offset-2 ring-offset-surface")}>
                  <EventArt accent={t.accent} seed={`vault-${i}`} scrim={false} />
                  {t.you && (
                    <span className="absolute bottom-1.5 left-1.5 rounded-full bg-violet px-2 py-0.5 text-[11px] font-medium text-white">You</span>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-3 flex justify-center">
              <span className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[14px] font-medium text-canvas">
                <ScanFace className="size-4" aria-hidden /> Find my photos
              </span>
            </div>
          </div>
        </figure>

        <div className="order-1 lg:order-2">
          <p className="inline-flex rounded-full bg-mint px-3 py-1 text-[14px] font-medium text-aubergine">Photo Vault</p>
          <h2 id="vault-h" className="mt-5 font-display text-display-xl text-ink">
            Every photo, <em>and you in one click.</em>
          </h2>
          <p className="mt-4 max-w-[440px] text-[17px] leading-[1.55] text-ink-2">
            Hosts drop in hundreds of photos from the night, and the Vault keeps them together, sorted by event.
          </p>
          <ul className="mt-6 space-y-4">
            {[
              { icon: Images, text: "All of an event's photos in one place, not scattered across chats and drives." },
              { icon: ScanFace, text: "Face identification picks out the photos you're in. Take one selfie once and they find you." },
              { icon: Check, text: "Private to the people who were there. Pull up yours in a single click." },
            ].map((r) => (
              <li key={r.text} className="flex gap-3">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-sunken text-ink" aria-hidden>
                  <r.icon className="size-4" />
                </span>
                <span className="text-[16px] text-ink-2">{r.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── 4. Organizers keep 100% ─────────────────────────────────────────────────────────────────── */

function ZeroCut() {
  return (
    <section aria-labelledby="payout-h" className="mx-auto mt-24 max-w-[1200px] overflow-hidden rounded-[32px] bg-aubergine text-white md:mt-32">
      <div className="grid items-center gap-10 px-6 py-14 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16 md:px-14 md:py-20">
        <p className="font-display text-[clamp(96px,16vw,200px)] leading-[0.85] tracking-[-0.04em]" aria-hidden>
          100%
        </p>
        <div>
          <p className="inline-flex rounded-full bg-sunny px-3 py-1 text-[14px] font-medium text-aubergine">For organizers</p>
          <h2 id="payout-h" className="mt-5 font-display text-display-xl">
            Organizers keep <em>every rupee.</em>
          </h2>
          <p className="mt-4 max-w-[480px] text-[17px] leading-[1.55] text-violet-muted">
            Ticket money goes straight from the attendee to the organizer by UPI. EvntCult never holds it and never takes a share.
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-3">
            {[
              { icon: IndianRupee, title: "Zero platform cut", body: "100% of ticket revenue is yours." },
              { icon: Handshake, title: "No middlemen", body: "No agent or gateway taking a slice." },
              { icon: ReceiptText, title: "No hidden fees", body: "Attendees pay the ticket price. Nothing added on top." },
            ].map((p) => (
              <li key={p.title} className="rounded-[16px] border border-white/15 p-4">
                <p.icon className="size-5 text-mint" aria-hidden />
                <p className="mt-3 text-[16px] font-medium">{p.title}</p>
                <p className="mt-1 text-[14px] text-white/70">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── 5. Sign up ──────────────────────────────────────────────────────────────────────────────── */

function Closing() {
  return (
    <section aria-labelledby="cta-h" className="mx-auto max-w-[900px] px-2 py-24 text-center md:py-32">
      <h2 id="cta-h" className="font-display text-display-xl text-ink">
        Your next event <em>starts here.</em>
      </h2>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/signin?mode=signup" className={ctaPrimary}>
          Sign up free
        </Link>
        <Link href="/signin" className={ghost}>
          Log in
        </Link>
      </div>
    </section>
  );
}

/** Logged-out home: hero with a glimpse of the app, OnePass, Photo Vault, organizers keep 100%, sign up. */
export function PublicLanding() {
  return (
    <div className="px-3 pb-6 md:px-6">
      <Hero />
      <OnePass />
      <PhotoVault />
      <ZeroCut />
      <Closing />
    </div>
  );
}
