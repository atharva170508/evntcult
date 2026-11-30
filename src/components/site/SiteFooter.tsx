import Link from "next/link";
import { ThemeSwitch } from "./ThemeSwitch";
import { BrandLogo } from "./Brand";
import type { NavViewer } from "./SiteHeader";

/** Compact footer: an inset violet block with the wordmark, five links and the theme switch. */
export function SiteFooter({ viewer }: { viewer: NavViewer | null }) {
  const links = [
    { href: "/events", label: "Events" },
    { href: "/calendar", label: "Calendar" },
    { href: "/passes", label: "Passes" },
    { href: viewer?.isOrganizer ? "/organizer" : "/host", label: "Host" },
    { href: "/terms", label: "Terms" },
  ];

  return (
    <footer className="px-3 pb-24 pt-10 print:hidden md:px-6 md:pb-6">
      <div className="mx-auto max-w-[1200px] rounded-[32px] bg-violet px-6 py-10 text-white md:px-12 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Link href="/dashboard" aria-label="EvntCult home">
            <BrandLogo tone="white" className="text-[44px] md:text-[56px]" />
          </Link>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-1">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-white/85 transition-colors duration-fast hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-4 border-t border-white/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] text-[#D9D2FF]">© {new Date().getFullYear()} EvntCult</p>
          <ThemeSwitch className="max-w-[240px] bg-white/10 [&_[aria-checked=false]]:text-white/80 [&_[aria-checked=true]]:bg-white [&_[aria-checked=true]]:text-[#1A1033]" />
        </div>
      </div>
    </footer>
  );
}
