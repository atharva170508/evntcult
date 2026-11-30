"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Search } from "lucide-react";
import { cn, initials } from "@/lib/utils";
import { NotificationBell } from "@/components/shell/NotificationBell";
import { workspaceFor, type Workspace } from "@/components/shell/nav";
import { BrandLogo } from "./Brand";
import { ThemeSwitch } from "./ThemeSwitch";
import { BottomSheet } from "@/components/ui/BottomSheet";

export interface NavViewer {
  name: string;
  email: string;
  image?: string | null;
  isOrganizer: boolean;
  isAdmin?: boolean;
}

async function logout() {
  await fetch("/api/auth/session", { method: "DELETE" }).catch(() => null);
  window.location.href = "/dashboard";
}

const SIGNED_IN_LINKS = [
  { href: "/dashboard", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/calendar", label: "Calendar" },
  { href: "/passes", label: "Passes" },
  { href: "/certificates", label: "Certs" },
];

/**
 * Sticky 72px cream navbar: lowercase italic serif wordmark left, centred links, search and a
 * solid aubergine pill on the right. A hairline appears once the page scrolls.
 */
export function SiteHeader({
  viewer,
  onSearch,
  onEnterCode,
}: {
  viewer: NavViewer | null;
  wide?: boolean;
  onSearch: () => void;
  onEnterCode: () => void;
}) {
  const pathname = usePathname();
  const ws = workspaceFor(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileMenu(false), [pathname]);

  // Visitors get a bare header (logo, Log in, Sign up): no menu, no search, no hosting.
  const navLinks = ws === "admin" || !viewer ? [] : SIGNED_IN_LINKS;
  const pill =
    "inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-5 text-[14px] font-medium text-canvas transition-opacity duration-fast hover:opacity-90";

  return (
    <>
      <header
        ref={ref}
        className={cn(
          "sticky top-0 z-40 h-[72px] bg-canvas pt-[env(safe-area-inset-top)] text-ink transition-colors duration-base print:hidden",
          scrolled ? "border-b border-line" : "border-b border-transparent",
        )}
      >
        <div className="mx-auto grid h-full max-w-[1200px] grid-cols-[1fr_auto] items-center gap-6 px-5 md:grid-cols-[1fr_auto_1fr] md:px-8">
          <div className="flex items-center gap-3">
            <Link href={ws === "admin" ? "/admin" : "/dashboard"} aria-label="EvntCult home" className="py-1">
              <BrandLogo className="text-[30px]" />
            </Link>
            {ws === "admin" && (
              <span className="rounded-full bg-sunken px-2.5 py-0.5 text-[13px] font-medium text-ink-muted">Admin</span>
            )}
          </div>

          {navLinks.length > 0 ? (
            <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
              {navLinks.map((item) => {
                const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors duration-fast",
                      active ? "bg-sunken text-ink" : "text-ink-2 hover:text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          ) : (
            <span className="hidden md:block" />
          )}

          <div className="flex items-center justify-end gap-2">
            {ws !== "admin" && viewer && (
              <button
                type="button"
                onClick={onSearch}
                aria-label="Search"
                className="grid size-10 place-items-center rounded-full text-ink transition-colors duration-fast hover:bg-sunken"
              >
                <Search className="size-[18px]" aria-hidden />
              </button>
            )}
            <div className="hidden shrink-0 items-center gap-2 md:flex">
              {viewer && <NotificationBell />}
              {!viewer ? (
                <>
                  <Link href="/signin" className="whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] font-medium text-ink-2 hover:text-ink">
                    Log in
                  </Link>
                  <Link href="/signin?mode=signup" className={pill}>
                    Sign up
                  </Link>
                </>
              ) : ws !== "admin" ? (
                <Link href={viewer.isOrganizer ? "/organizer/events/new" : "/host"} className={pill}>
                  {viewer.isOrganizer ? "Host an Event" : "Apply to host"}
                </Link>
              ) : null}
              {viewer && <AccountMenu viewer={viewer} ws={ws} onEnterCode={onEnterCode} />}
            </div>
            <div className="flex items-center gap-1 md:hidden">
              {!viewer && (
                <>
                  <Link href="/signin" className="inline-flex h-10 items-center rounded-full px-3 text-[14px] font-medium text-ink-2 hover:text-ink">
                    Log in
                  </Link>
                  <Link href="/signin?mode=signup" className="inline-flex h-10 items-center rounded-full bg-ink px-4 text-[14px] font-medium text-canvas">
                    Sign up
                  </Link>
                </>
              )}
              {viewer && (
              <button
                type="button"
                onClick={() => setMobileMenu(true)}
                aria-expanded={mobileMenu}
                aria-label="Open menu"
                className="grid size-11 place-items-center rounded-full text-ink hover:bg-sunken"
              >
                {viewer ? (
                  <span className="grid size-9 place-items-center rounded-full bg-violet text-[13px] font-semibold text-white">
                    {initials(viewer.name)}
                  </span>
                ) : (
                  <Menu className="size-5" aria-hidden />
                )}
              </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {mobileMenu && (
        <MobileDrawer
          viewer={viewer}
          ws={ws}
          pathname={pathname}
          onClose={() => setMobileMenu(false)}
          onSearch={onSearch}
          onEnterCode={onEnterCode}
        />
      )}
    </>
  );
}

function useDismiss(open: boolean, close: () => void) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) =>
      box.current && !box.current.contains(e.target as Node) && close();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);
  return box;
}

const menuItem =
  "flex w-full items-center justify-between px-4 py-3 text-left text-[14px] text-ink transition-colors hover:bg-sunken";

function AccountMenu({
  viewer,
  ws,
  onEnterCode,
}: {
  viewer: NavViewer;
  ws: Workspace;
  onEnterCode: () => void;
}) {
  const [open, setOpen] = useState(false);
  const box = useDismiss(open, () => setOpen(false));
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Account menu"
        className={cn(
          "grid size-10 place-items-center rounded-full bg-violet text-[13px] font-semibold text-white transition-transform duration-fast hover:scale-[1.04]",
          open && "scale-[1.04]",
        )}
      >
        {initials(viewer.name)}
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-[52px] z-50 w-64 overflow-hidden rounded-[16px] border border-line bg-surface py-2 text-ink"
        >
          <div className="border-b border-line px-4 pb-3 pt-1">
            <p className="truncate font-display text-[24px] leading-tight text-ink">{viewer.name}</p>
            <p className="mt-0.5 truncate text-[13px] text-ink-muted">{viewer.email}</p>
          </div>
          <Link role="menuitem" href="/vault" className={menuItem}>Photo Vault</Link>
          <Link role="menuitem" href="/venues" className={menuItem}>Venues</Link>
          <Link role="menuitem" href="/profile" className={menuItem}>Profile</Link>
          <div className="my-1 h-px bg-line" />
          {viewer.isOrganizer ? (
            <Link role="menuitem" href="/organizer" className={menuItem}>My hosted events</Link>
          ) : (
            <Link role="menuitem" href="/host" className={menuItem}>Apply to host</Link>
          )}
          {viewer.isAdmin && ws !== "admin" && (
            <Link role="menuitem" href="/admin" className={menuItem}>Admin</Link>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onEnterCode();
            }}
            className={menuItem}
          >
            Enter event code
          </button>
          <div className="my-1 h-px bg-line" />
          <div className="px-3 py-2">
            <ThemeSwitch />
          </div>
          <div className="my-1 h-px bg-line" />
          <button type="button" role="menuitem" onClick={logout} className={cn(menuItem, "text-ink-muted hover:text-ink")}>
            Log out
          </button>
        </div>
      )}
    </div>
  );
}

function MobileDrawer({
  viewer,
  ws,
  pathname,
  onClose,
  onSearch,
  onEnterCode,
}: {
  viewer: NavViewer | null;
  ws: Workspace;
  pathname: string;
  onClose: () => void;
  onSearch: () => void;
  onEnterCode: () => void;
}) {
  const row = "flex min-h-[52px] w-full items-center justify-between text-left font-display text-[28px] text-ink";

  return (
    <BottomSheet label="Navigation menu" onClose={onClose}>
      <nav aria-label="Mobile navigation" className="divide-y divide-line border-t border-line">
        {(viewer ? SIGNED_IN_LINKS : []).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            aria-current={pathname === item.href ? "page" : undefined}
            className={cn(row, pathname === item.href && "text-violet")}
          >
            <span>{item.label}</span>
            <ArrowUpRight className="size-4 text-ink-muted" aria-hidden />
          </Link>
        ))}
        <button
          type="button"
          onClick={() => {
            onClose();
            onSearch();
          }}
          className={row}
        >
          <span>Search</span>
          <ArrowUpRight className="size-4 text-ink-muted" aria-hidden />
        </button>
        {viewer && (
          <>
            <Link href="/vault" onClick={onClose} className={row}>
              <span>Photo Vault</span>
              <ArrowUpRight className="size-4 text-ink-muted" aria-hidden />
            </Link>
            <Link href="/venues" onClick={onClose} className={row}>
              <span>Venues</span>
              <ArrowUpRight className="size-4 text-ink-muted" aria-hidden />
            </Link>
            <Link href="/profile" onClick={onClose} className={row}>
              <span>Profile</span>
              <ArrowUpRight className="size-4 text-ink-muted" aria-hidden />
            </Link>
            {viewer.isOrganizer && (
              <Link href="/organizer" onClick={onClose} className={row}>
                <span>Organizer</span>
                <ArrowUpRight className="size-4 text-ink-muted" aria-hidden />
              </Link>
            )}
            {viewer.isAdmin && ws !== "admin" && (
              <Link href="/admin" onClick={onClose} className={row}>
                <span>Admin</span>
                <ArrowUpRight className="size-4 text-ink-muted" aria-hidden />
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnterCode();
              }}
              className={row}
            >
              <span>Event code</span>
              <ArrowUpRight className="size-4 text-ink-muted" aria-hidden />
            </button>
          </>
        )}
      </nav>

      <div className="mt-5 space-y-3 border-t border-line pt-4">
        <ThemeSwitch />
        {viewer ? (
          <button
            type="button"
            onClick={logout}
            className="flex min-h-[48px] w-full items-center justify-center rounded-full border border-ink/20 text-[15px] font-medium text-ink"
          >
            Log out
          </button>
        ) : (
          <Link
            href="/signin"
            onClick={onClose}
            className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-ink text-[15px] font-medium text-canvas"
          >
            Log in
          </Link>
        )}
      </div>
    </BottomSheet>
  );
}
