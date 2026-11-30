"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ATTEND_NAV, VISITOR_HREF, isMainActive, workspaceFor } from "@/components/shell/nav";

/** Phone tab bar: cream ground, 1px top hairline, violet active tab on a soft pill. */
export function TabBar({ signedIn = true }: { signedIn?: boolean }) {
  const pathname = usePathname();
  const ws = workspaceFor(pathname);
  if (
    ws === "admin" ||
    /^\/events\/[^/]+$/.test(pathname) ||
    (!signedIn && pathname === "/dashboard")
  ) {
    return null;
  }

  const items = ATTEND_NAV;

  return (
    <nav
      aria-label="Tabs"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas pb-[env(safe-area-inset-bottom)] print:hidden md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {items.map((item) => {
          const active = isMainActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={!signedIn && VISITOR_HREF[item.href] ? VISITOR_HREF[item.href] : item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-[60px] flex-col items-center justify-center gap-1 transition-colors duration-fast",
                  active ? "text-violet" : "text-ink-muted hover:text-ink",
                )}
              >
                <span className={cn("grid h-7 w-12 place-items-center rounded-full transition-colors duration-fast", active && "bg-violet/10")}>
                  <Icon className="size-[20px]" strokeWidth={active ? 2.1 : 1.6} aria-hidden />
                </span>
                <span className="text-[12px] font-medium">
                  {item.short ?? item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
