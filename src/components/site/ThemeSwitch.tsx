"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

type Theme = "dark" | "light" | "system";
const KEY = "ec_theme_v4";

/** Warm cream is the default; aubergine dark (.dark) only when chosen or set by the system. */
export function applyTheme(t: Theme) {
  const dark = t === "dark" || (t === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.classList.toggle("light", !dark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#140F24" : "#F6F3EC");
}

export function ThemeSwitch({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => {
    try {
      setTheme((localStorage.getItem(KEY) as Theme) || "light");
    } catch {}
  }, []);
  useEffect(() => {
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => applyTheme("system");
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [theme]);

  const pick = (t: Theme) => {
    setTheme(t);
    try {
      localStorage.setItem(KEY, t);
    } catch {}
    applyTheme(t);
  };

  const opts: [Theme, string, typeof Moon][] = [
    ["light", "Light", Sun],
    ["dark", "Dark", Moon],
    ["system", "Auto", Monitor],
  ];
  return (
    <div
      role="radiogroup"
      aria-label="Appearance"
      className={cn(
        "grid grid-cols-3 gap-1 rounded-full bg-sunken p-1",
        className,
      )}
    >
      {opts.map(([v, l, Icon]) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={theme === v}
          onClick={() => pick(v)}
          className={cn(
            "flex h-9 items-center justify-center gap-1.5 rounded-full text-[13px] font-medium transition-colors",
            theme === v
              ? "bg-ink text-canvas"
              : "text-ink-muted hover:text-ink",
          )}
        >
          <Icon className="size-3" aria-hidden /> {l}
        </button>
      ))}
    </div>
  );
}

export function ThemeToggle({ className }: { className?: string }) {
  const [light, setLight] = useState(false);

  useEffect(() => {
    const sync = () => setLight(document.documentElement.classList.contains("light"));
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  const flip = () => {
    const next: Theme = light ? "dark" : "light";
    try {
      localStorage.setItem(KEY, next);
    } catch {}
    applyTheme(next);
    setLight(next === "light");
  };

  return (
    <button
      type="button"
      onClick={flip}
      aria-label={light ? "Switch to dark mode" : "Switch to ivory mode"}
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-full border border-line bg-transparent text-ink transition-colors hover:bg-sunken",
        className,
      )}
    >
      {light ? <Moon className="size-3.5" aria-hidden /> : <Sun className="size-3.5" aria-hidden />}
    </button>
  );
}

export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('${KEY}')||'light';var d=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.classList.toggle('light',!d)}catch(e){document.documentElement.classList.add('light')}try{var h=document.documentElement,u=navigator.userAgent;h.dataset.platform=/iPhone|iPad|iPod/.test(u)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)?'ios':/Android/.test(u)?'android':'other';if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)h.dataset.standalone=''}catch(e){}})()`;
