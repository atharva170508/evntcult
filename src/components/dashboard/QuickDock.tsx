"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

/** Seamless minimal utility bar for signed-in users. */
export function QuickDock({
  isOrganizer,
}: {
  passCount?: number;
  isOrganizer: boolean;
}) {
  const router = useRouter();
  const [code, setCode] = useState("");

  const submitCode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = code.trim();
    if (!cleaned) return;
    router.push(`/c/${encodeURIComponent(cleaned.toLowerCase())}`);
  };

  return (
    <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <form onSubmit={submitCode} className="flex items-center gap-1.5 rounded-full border border-line bg-surface p-1.5 pl-4 md:w-[340px]">
        <label htmlFor="dash-event-code" className="sr-only">
          Enter event code
        </label>
        <input
          id="dash-event-code"
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Have an event code?"
          className="h-9 min-w-0 flex-1 bg-transparent text-[15px] text-ink placeholder:text-ink-muted focus:outline-none"
        />
        <button
          type="submit"
          disabled={!code.trim()}
          aria-label="Open event by code"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-violet px-4 text-[14px] font-medium text-white transition-colors hover:bg-violet-hover disabled:opacity-40"
        >
          <span>Join</span>
          <ArrowRight className="size-3.5" aria-hidden />
        </button>
      </form>

      <nav aria-label="Quick tools" className="flex flex-wrap items-center gap-2">
        <Link href="/vault" className="inline-flex h-10 items-center rounded-full bg-sunken px-4 text-[14px] font-medium text-ink transition-colors duration-fast hover:bg-mist">
          Photo Vault
        </Link>
        <Link href="/venues" className="inline-flex h-10 items-center rounded-full bg-sunken px-4 text-[14px] font-medium text-ink transition-colors duration-fast hover:bg-mist">
          Venues
        </Link>
        {isOrganizer ? (
          <>
            <Link href="/organizer" className="inline-flex h-10 items-center rounded-full bg-sunken px-4 text-[14px] font-medium text-ink transition-colors duration-fast hover:bg-mist">
              Hosted
            </Link>
            <Link href="/organizer/events/new" className="inline-flex h-10 items-center rounded-full bg-ink px-4 text-[14px] font-medium text-canvas transition-opacity duration-fast hover:opacity-90">
              Create event
            </Link>
          </>
        ) : (
          <Link href="/host" className="inline-flex h-10 items-center rounded-full bg-ink px-4 text-[14px] font-medium text-canvas transition-opacity duration-fast hover:opacity-90">
            Host an event
          </Link>
        )}
      </nav>
    </div>
  );
}
