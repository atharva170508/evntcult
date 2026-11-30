"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { m } from "motion/react";
import { EASE } from "@/components/motion/MotionProvider";

const KINDS: { key: string; label: string; href: string }[] = [
  { key: "", label: "All", href: "/events" },
  { key: "TECH", label: "Tech", href: "/events?type=TECH" },
  { key: "CULTURAL", label: "Cultural", href: "/events?type=CULTURAL" },
  { key: "SPORTS", label: "Sports", href: "/events?type=SPORTS" },
  { key: "GAMING", label: "Gaming", href: "/events?type=GAMING" },
  { key: "WORKSHOP", label: "Workshops", href: "/events?type=WORKSHOP" },
  { key: "TALK", label: "Talks", href: "/events?type=TALK" },
  { key: "PARTY", label: "Parties", href: "/events?type=PARTY" },
  { key: "free", label: "Free", href: "/events?price=free" },
];

/** Minimal editorial category rail: uppercase tracked labels with champagne-gold underline. */
export function KindRail() {
  const pathname = usePathname();
  const params = useSearchParams();
  const current =
    pathname === "/events"
      ? (params.get("type") ?? (params.get("price") === "free" ? "free" : ""))
      : null;

  return (
    <nav
      aria-label="Browse by category"
      className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1"
    >
      {KINDS.map((k) => {
        const active = current === k.key;
        return (
          <Link
            key={k.label}
            href={k.href}
            aria-current={active ? "true" : undefined}
            className={cn(
              "relative inline-flex h-10 shrink-0 items-center rounded-full px-4 text-[14px] font-medium transition-colors duration-fast",
              active ? "text-canvas" : "bg-sunken text-ink hover:bg-mist",
            )}
          >
            {active && (
              <m.span
                layoutId="kind-pill"
                aria-hidden
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ duration: 0.25, ease: EASE }}
              />
            )}
            <span className="relative">{k.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
