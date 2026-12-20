import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { ProfileMenu } from "./ProfileMenu";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader
        actions={
          <>
            <ButtonLink href="/studio" variant="gold" size="sm" icon="edit" className="h-10 px-4">
              <span className="hidden sm:inline">Create biodata</span>
              <span className="sm:hidden">Create</span>
            </ButtonLink>
            <ProfileMenu />
          </>
        }
      />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}

export function PageIntro({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-6 pt-10">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ui-gold-dark">{kicker}</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-ui-primary sm:text-5xl">{title}</h1>
      {children && <div className="mt-3 max-w-2xl text-ui-muted">{children}</div>}
    </div>
  );
}
