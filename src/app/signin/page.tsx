import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getViewer } from "@/lib/rbac";
import { BrandLogo } from "@/components/site/Brand";
import { codeLoginOn } from "@/lib/email";
import { safeNextPath } from "@/lib/auth-shared";
import { SignInForm } from "./SignInForm";

export const metadata: Metadata = { title: "Sign in" };
export const dynamic = "force-dynamic";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; mode?: string }>;
}) {
  const { next: nextParam, mode } = await searchParams;
  const signup = mode === "signup";
  const next = safeNextPath(nextParam);
  if (await getViewer()) redirect(next);

  return (
    <main id="main" className="flex min-h-dvh flex-col bg-canvas px-4 py-5 text-ink md:px-8">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between">
        <Link href="/dashboard" aria-label="EvntCult home">
          <BrandLogo className="text-[30px]" />
        </Link>
        <Link href="/dashboard" className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-[14px] font-medium text-ink-2 hover:bg-sunken hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden />
          Home
        </Link>
      </div>

      <div className="mx-auto my-auto w-full max-w-[440px] py-10">
        <div className="rounded-[24px] border border-line bg-surface p-6 md:p-8">
          <h1 className="font-display text-[44px] leading-none tracking-[-0.015em] text-ink">
            {signup ? (
              <>
                Get your <em>pass.</em>
              </>
            ) : (
              <>
                Welcome <em>back.</em>
              </>
            )}
          </h1>
          <SignInForm next={next} signup={signup} codeLogin={codeLoginOn()} />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-[14px] text-ink-muted">
            <Link
              href={`/signin?${signup ? "" : "mode=signup&"}next=${encodeURIComponent(next)}`}
              className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
            >
              {signup ? "Log in instead" : "Create an account"}
            </Link>
            <Link href="/dashboard" className="hover:text-ink">
              Continue as guest
            </Link>
          </div>
        </div>
        <p className="mt-5 text-center text-[13px] text-ink-muted">
          By continuing you agree to our{" "}
          <Link href="/terms" className="underline underline-offset-4 hover:text-ink">
            Terms
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
