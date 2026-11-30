import Link from "next/link";
import { ThemeSwitch } from "./ThemeSwitch";
import { BrandLogo } from "./Brand";

/**
 * Compact footer: an inset violet block with the wordmark, the Terms link, the Synchronous Labs
 * credit and contact email, and the theme switch. The same for everyone; page links live in the header
 * and tab bar.
 */
export function SiteFooter() {
  return (
    <footer className="px-3 pb-24 pt-10 print:hidden md:px-6 md:pb-6">
      <div className="mx-auto max-w-[1200px] rounded-[32px] bg-violet px-6 py-10 text-white md:px-12 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Link href="/dashboard" aria-label="EvntCult home">
            <BrandLogo tone="white" className="text-[44px] md:text-[56px]" />
          </Link>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link
              href="/terms"
              className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-white/85 underline decoration-white/35 underline-offset-4 transition-colors duration-fast hover:text-white hover:decoration-white"
            >
              Terms &amp; Conditions
            </Link>
          </nav>
        </div>
        <div className="mt-8 grid gap-6 border-t border-white/20 pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
          <div className="space-y-1 text-[14px]">
            <p className="font-medium text-white">Made by Synchronous Labs</p>
            <p className="text-violet-muted">Many minds. One momentum.</p>
            <p className="pt-2">
              <a href="mailto:evntcult@gmail.com" className="text-white/85 underline decoration-white/35 underline-offset-4 hover:text-white hover:decoration-white">
                evntcult@gmail.com
              </a>
            </p>
            <p className="pt-2 text-violet-muted">© {new Date().getFullYear()} EvntCult</p>
          </div>
          <ThemeSwitch className="max-w-[240px] bg-white/10 [&_[aria-checked=false]]:text-white/80 [&_[aria-checked=true]]:bg-white [&_[aria-checked=true]]:text-[#1A1033]" />
        </div>
      </div>
    </footer>
  );
}
