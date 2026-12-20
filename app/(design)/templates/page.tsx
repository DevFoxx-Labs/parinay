import type { Metadata } from "next";
import Link from "next/link";
import { MiniPage } from "@/components/biodata/Thumbs";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { Icon } from "@/components/ui/Icon";
import { LAYOUT_BY_ID } from "@/lib/design/catalog";
import { themeToDesign } from "@/lib/design/compose";
import { COLLECTIONS, THEMES } from "@/lib/design/themes";

export const metadata: Metadata = {
  title: "Templates",
  description: "Browse 30+ marriage biodata themes — traditional, floral, modern, luxury, cultural and artistic.",
};

export default function TemplatesPage() {
  return (
    <PageShell>
      <PageIntro kicker="Templates" title="Choose a starting theme">
        Every theme is a starting point. After you pick one you can change the layout, border, pattern, fonts and colours independently — your details are never lost.
      </PageIntro>
      <nav aria-label="Collections" className="mx-auto flex max-w-6xl flex-wrap gap-2 px-5">
        {COLLECTIONS.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="h-9 rounded-full bg-ui-surface px-4 text-sm leading-9 ring-1 ring-ui-border-strong/70 hover:bg-ui-surface-2">
            {c.name}
          </a>
        ))}
      </nav>
      <div className="mx-auto max-w-6xl px-5 pb-16">
        {COLLECTIONS.map((c) => {
          const list = THEMES.filter((t) => t.collection === c.id);
          return (
            <section key={c.id} id={c.id} aria-labelledby={`h-${c.id}`} className="scroll-mt-28 pt-10">
              <h2 id={`h-${c.id}`} className="font-display text-3xl font-semibold text-ui-text">
                {c.name}
                <span className="ml-3 align-middle text-sm font-normal text-ui-muted">{list.length} themes</span>
              </h2>
              {c.id === "cultural" && <p className="mt-1 text-sm text-ui-muted">Design collections inspired by regional art — for anyone who loves the look.</p>}
              <ul className="mt-5 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {list.map((t) => (
                  <li key={t.id} className="flex flex-col rounded-2xl border border-ui-border bg-ui-surface p-3 [content-visibility:auto] [contain-intrinsic-size:auto_380px]">
                    <div className="flex justify-center overflow-hidden rounded-lg bg-ui-surface-2 ring-1 ring-ui-border">
                      <MiniPage design={themeToDesign(t)} scale={0.24} />
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-ui-primary">{t.name}</h3>
                    <p className="text-sm text-ui-muted">{t.description}</p>
                    <p className="mt-1 text-xs text-ui-muted">Layout: {LAYOUT_BY_ID.get(t.layout)?.name}</p>
                    <Link
                      href={`/studio?theme=${t.id}`}
                      className="mt-3 inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-ui-primary px-3 text-sm font-medium text-white hover:bg-ui-primary-hover"
                    >
                      Use this theme <Icon name="arrowRight" size={16} />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
