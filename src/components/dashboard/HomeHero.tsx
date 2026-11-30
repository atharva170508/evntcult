"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EmptyTicket } from "./EmptyTicket";
import { DashboardGreeting } from "./DashboardGreeting";
import { passName } from "@/lib/pass-name";

export type HeroEvent = {
  id: string;
  slug: string;
  title: string;
  startsAt: string;
  endsAt: string;
  venueName: string | null;
  accent: string;
  bannerUrl?: string | null;
  registered: number;
  feePaise: number;
  passSerial?: string | null;
};

const IST = { timeZone: "Asia/Kolkata" } as const;
const pad = (n: number) => String(n).padStart(2, "0");

/** Signed-in Home hero: inset violet block with the next event, and a white countdown card. */
export function HomeHero({
  e,
  mine,
  dateLine,
  name,
  passCount = 0,
  isOrganizer = false,
}: {
  e: HeroEvent | null;
  mine: boolean;
  dateLine: string;
  name: string;
  passCount?: number;
  isOrganizer?: boolean;
}) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!e) return <EmptyTicket name={name} dateLine={dateLine} isOrganizer={isOrganizer} />;

  const start = Date.parse(e.startsAt);
  const end = Date.parse(e.endsAt);
  const live = now !== null && now >= start && now < end;
  const left = now === null ? null : Math.max(0, Math.floor((start - now) / 1000));
  const days = left === null ? null : Math.floor(left / 86400);
  const hms =
    left === null
      ? "--:--:--"
      : `${pad(Math.floor((left % 86400) / 3600))}:${pad(Math.floor((left % 3600) / 60))}:${pad(left % 60)}`;
  const when = `${new Date(e.startsAt).toLocaleDateString("en-IN", {
    ...IST,
    weekday: "short",
    day: "numeric",
    month: "short",
  })}, ${new Date(e.startsAt)
    .toLocaleTimeString("en-IN", { ...IST, hour: "numeric", minute: "2-digit" })
    .toLowerCase()}`;
  const href = mine ? "/passes" : `/events/${e.slug}#register`;

  return (
    <section aria-labelledby="hero-title" className="pt-2">
      <DashboardGreeting
        headline={live ? "Doors are open" : mine ? "You are all set" : "Up next"}
        name={name}
        dateLine={dateLine}
        passCount={passCount}
        subtitle={
          live
            ? "Your pass is ready to scan at the gate."
            : mine
              ? "Your next event pass is locked in."
              : "Claim your seat in one tap."
        }
        asHeading={false}
      />

      <div className="grid gap-8 overflow-hidden rounded-[32px] bg-violet p-6 text-white md:grid-cols-[1.25fr_1fr] md:items-center md:p-12">
        <div className="min-w-0">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[14px] font-medium text-[#1A1033] ${live ? "bg-mint" : mine ? "bg-mint" : "bg-coral"}`}>
            {live && <span className="size-1.5 rounded-full bg-[#0F7A4D]" aria-hidden />}
            {live ? "Live now" : mine ? "Your pass" : "Featured"}
          </span>
          <h1 id="hero-title" className="mt-5 font-display text-[clamp(40px,5.4vw,72px)] leading-[0.98] tracking-[-0.02em]">
            {e.title}
          </h1>
          <p className="mt-3 text-[16px] tabular-nums text-[#D9D2FF]">
            {when}
            {e.venueName ? `, ${e.venueName}` : ""}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={href} className="inline-flex h-12 items-center gap-1.5 rounded-full bg-white px-6 text-[16px] font-medium text-[#1A1033] transition-opacity duration-fast hover:opacity-90">
              {live ? (mine ? "Show pass" : "Go now") : mine ? "Open pass" : "Claim seat"}
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
            <Link href={`/events/${e.slug}`} className="inline-flex h-12 items-center rounded-full border border-white/45 px-6 text-[16px] font-medium text-white transition-colors duration-fast hover:bg-white/10">
              Details
            </Link>
          </div>
        </div>

        <div className="rounded-[24px] bg-white p-6 text-[#1A1033]">
          <p className="text-[14px] text-[#5E5670]">{live ? "In progress" : mine ? "Doors open in" : "Starts in"}</p>
          {live ? (
            <p className="mt-1 font-display text-[64px] leading-none">Now</p>
          ) : (
            <p className="mt-1 flex items-baseline gap-2 tabular-nums">
              {days !== null && days >= 1 && (
                <>
                  <span className="font-display text-[72px] leading-none">{days}</span>
                  <span className="mr-3 font-display text-[28px]">{days === 1 ? "day" : "days"}</span>
                </>
              )}
              <span className="text-[22px] font-medium">{hms}</span>
            </p>
          )}
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-[rgba(26,16,51,0.14)] pt-4">
            {mine && e.passSerial ? (
              <span className="min-w-0">
                <span className="block font-display text-[24px] leading-tight">{passName(e.passSerial).name}</span>
                <span className="block font-mono text-[13px] text-[#5E5670]">No. {passName(e.passSerial).no}</span>
              </span>
            ) : (
              <span className="text-[15px] tabular-nums text-[#5E5670]">
                {e.registered > 0 ? `${e.registered.toLocaleString("en-IN")} going` : "Be the first in"}
              </span>
            )}
            <span className="shrink-0 rounded-full bg-[#ECE7DC] px-3 py-1 text-[14px] font-medium tabular-nums">
              {e.feePaise > 0 ? `₹${(e.feePaise / 100).toLocaleString("en-IN")}` : "Free"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
