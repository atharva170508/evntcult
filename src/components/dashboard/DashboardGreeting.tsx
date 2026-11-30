"use client";

import Link from "next/link";

/** Signed-in masthead: the date and a pass-count pill above a serif greeting. */
export function DashboardGreeting({
  headline,
  name,
  subtitle,
  dateLine,
  passCount = 0,
  asHeading = true,
}: {
  headline: string;
  name: string;
  subtitle: string;
  dateLine: string;
  passCount?: number;
  asHeading?: boolean;
}) {
  const firstName = name.trim().split(/\s+/)[0] || name;
  const Heading = asHeading ? "h1" : "p";

  return (
    <div className="mb-6 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="tr-meta text-ink-muted">
          {dateLine}
        </p>
        {passCount > 0 && (
          <Link
            href="/passes"
            className="inline-flex h-9 items-center rounded-full bg-mint px-3.5 text-[14px] font-medium text-[#1A1033]"
          >
            {passCount} {passCount === 1 ? "active pass" : "active passes"}
          </Link>
        )}
      </div>

      <Heading
        id={asHeading ? "home-greeting" : undefined}
        className="mt-3 font-display text-display-xl text-ink"
      >
        {headline}, <em>{firstName}{headline.startsWith("What") ? "?" : "."}</em>
      </Heading>
      <p className="mt-2 text-[16px] text-ink-muted">
        {subtitle}
      </p>
    </div>
  );
}
