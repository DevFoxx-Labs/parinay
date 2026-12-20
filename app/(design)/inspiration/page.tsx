import type { Metadata } from "next";
import Link from "next/link";
import { BiodataDocument } from "@/components/biodata/BiodataDocument";
import { Scaled } from "@/components/biodata/Scaled";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { Icon } from "@/components/ui/Icon";
import { INSPIRATIONS, SAMPLE_TODAY } from "@/lib/biodata/inspirations";
import { encodeDesign } from "@/lib/design/sanitize";

export const metadata: Metadata = {
  title: "Inspiration",
  description: "Complete sample marriage biodatas. Start with the design you love — your own details are never replaced.",
};

export default function InspirationPage() {
  return (
    <PageShell>
      <PageIntro kicker="Inspiration gallery" title="Biodatas people love">
        Complete samples made with VivahPatra (all names are fictional). Pick one and start with its design — only the look is copied, never the sample details.
      </PageIntro>
      <ul className="mx-auto grid max-w-6xl gap-8 px-5 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {INSPIRATIONS.map((x, k) => (
          <li key={x.id} className="flex min-w-0 flex-col items-center rounded-2xl border border-ui-border bg-ui-surface p-4 [content-visibility:auto] [contain-intrinsic-size:auto_560px]">
            <div className="rounded-sm shadow-[0_16px_36px_-18px_rgb(94_16_39/0.5)]">
              <Scaled scale={0.3}>
                <BiodataDocument design={x.design} profile={x.profile} photoSrc={null} page={0} today={SAMPLE_TODAY} />
              </Scaled>
            </div>
            <div className="mt-4 w-full">
              <h2 className="font-display text-xl font-semibold text-ui-primary">{x.title}</h2>
              <p className="text-sm text-ui-muted">{x.note}</p>
              <Link
                href={`/studio?d=${encodeDesign(x.design)}`}
                prefetch={k < 3 ? undefined : false}
                className="mt-3 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-ui-primary px-3 text-sm font-medium text-white hover:bg-ui-primary-hover"
              >
                Start with this design <Icon name="arrowRight" size={16} />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
