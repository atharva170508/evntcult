import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Mail, ScanFace } from "lucide-react";
import { getViewer } from "@/lib/rbac";
import { ProfileForm } from "@/components/profile/ProfileForm";
import { ProfileFaceId } from "@/components/profile/ProfileFaceId";
import { PageHero } from "@/components/brand/PageHero";
import { BrandMark } from "@/components/site/Brand";
import { initials } from "@/lib/utils";

export const metadata: Metadata = { title: "Your profile" };
export const dynamic = "force-dynamic";

const ROLE_LABEL = { attendee: "Member", organizer: "Verified Organizer", admin: "Admin" } as const;

export default async function ProfilePage() {
  const viewer = await getViewer();
  if (!viewer) redirect("/signin?next=/profile");

  return (
    <div className="pb-16">
      <PageHero
        title={
          <>
            Your <em>profile</em>
          </>
        }
      />

      <div className="mt-10 grid items-start gap-12 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16">
        {/* Left: member card */}
        <aside className="space-y-8">
          <div className="overflow-hidden rounded-[24px] bg-violet p-6 text-white">
            <div className="flex items-center justify-between border-b border-white/20 pb-4">
              <div className="flex items-center gap-2.5">
                <BrandMark tone="white" className="size-5" />
                <span className="font-display text-[22px] italic text-white">
                  evntcult
                </span>
              </div>
              <span className="rounded-full bg-mint px-2.5 py-0.5 text-[13px] font-medium text-[#1A1033]">{ROLE_LABEL[viewer.role]}</span>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <span
                className="grid size-14 shrink-0 place-items-center rounded-full bg-white font-display text-[24px] text-[#1A1033]"
                aria-hidden
              >
                {initials(viewer.name)}
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-[30px] leading-none text-white">
                  {viewer.name}
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 truncate text-[14px] text-[#D9D2FF]">
                  <Mail className="size-3 shrink-0" aria-hidden />
                  <span className="truncate">{viewer.email}</span>
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-4">
              <span className="text-[14px] text-[#D9D2FF]">Photo Vault</span>
              <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-white">
                <ScanFace className="size-4" aria-hidden />
                {viewer.hasFaceId ? "Active" : "Not enrolled"}
              </span>
            </div>
          </div>

          <nav aria-label="Account sections" className="divide-y divide-line border-y border-line">
            {[
              { href: "/passes", label: "My Passes" },
              { href: "/vault", label: "Photo Vault" },
              { href: "/certificates", label: "Certificates" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="group flex min-h-[52px] items-center justify-between font-display text-[24px] text-ink transition-colors hover:text-violet"
              >
                <span>{label}</span>
                <ArrowRight className="size-4 text-violet transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            ))}
          </nav>
        </aside>

        {/* Right: Editable Details & Face ID */}
        <div className="space-y-10">
          <ProfileForm name={viewer.name} phone={viewer.phone} whatsappOptIn={viewer.whatsappOptIn} />
          <ProfileFaceId initialHasFaceId={viewer.hasFaceId} initialUpdatedAt={viewer.faceUpdatedAt} />
        </div>
      </div>
    </div>
  );
}
