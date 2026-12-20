import type { Metadata } from "next";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { MyDesigns } from "@/components/studio/MyDesigns";
import { ClearDataButton } from "@/components/site/ClearDataButton";

export const metadata: Metadata = {
  title: "My Designs",
  robots: { index: false },
};

export default function MyDesignsPage() {
  return (
    <PageShell>
      <PageIntro kicker="My Designs" title="Your saved versions">
        Saved on this device only. Open a version to keep editing, compare two looks, or download its PDF.
      </PageIntro>
      <div className="mx-auto max-w-6xl px-5 pb-16">
        <MyDesigns />
        <div className="mt-10 text-sm text-ui-muted">
          Using a shared computer? <ClearDataButton className="text-ui-primary underline underline-offset-2" />
        </div>
      </div>
    </PageShell>
  );
}
