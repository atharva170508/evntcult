"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DashboardGreeting } from "./DashboardGreeting";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { key: "CULTURAL", label: "Cultural" },
  { key: "TECH", label: "Tech" },
  { key: "PARTY", label: "Nightlife" },
  { key: "WORKSHOP", label: "Workshops" },
  { key: "SPORTS", label: "Sports" },
] as const;

/** Minimal signed-in empty state when the user has no active upcoming pass. */
export function EmptyTicket({
  name,
  dateLine,
  isOrganizer = false,
}: {
  name: string;
  dateLine: string;
  isOrganizer?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const current = CATEGORIES[idx];

  return (
    <section aria-labelledby="home-greeting" className="pt-2">
      <DashboardGreeting
        headline="Welcome"
        name={name}
        dateLine={dateLine}
        subtitle=""
      />

      <div className="relative overflow-hidden rounded-[10px] border border-line bg-surface">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/rooftop-night.jpg"
          alt=""
          className="absolute inset-0 size-full object-cover opacity-30"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(26,16,51,0.95) 0%, rgba(26,16,51,0.78) 60%, rgba(26,16,51,0.55) 100%)",
          }}
        />

        <div className="relative z-10 flex flex-col gap-8 p-7 md:p-12">
          <h2 className="max-w-[14ch] font-display text-[clamp(38px,5vw,66px)] leading-[0.92] text-[#F6F3EC]">
            Your next pass starts <em>here.</em>
          </h2>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Choose category">
            {CATEGORIES.map((item, i) => {
              const active = i === idx;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setIdx(i)}
                  className={cn(
                    "tr-meta inline-flex min-h-[42px] items-center rounded-[10px] border px-4 transition-colors",
                    active
                      ? "border-violet bg-violet text-white"
                      : "border-[#F6F3EC]/20 bg-[#1A1033]/60 text-[#F6F3EC]/80 hover:border-violet hover:text-violet",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={`/events?type=${current.key}`}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-violet px-6 text-[13px] font-medium text-white transition-colors hover:bg-violet-hover"
            >
              <span>Explore {current.label}</span>
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <Link
              href={isOrganizer ? "/organizer/events/new" : "/events"}
              className="inline-flex h-12 items-center rounded-full border border-[#F6F3EC]/25 px-6 text-[13px] font-medium text-[#F6F3EC] transition-colors hover:border-violet hover:text-violet"
            >
              {isOrganizer ? "Create event" : "All events"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
