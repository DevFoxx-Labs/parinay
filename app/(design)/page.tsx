import Link from "next/link";
import { BiodataDocument } from "@/components/biodata/BiodataDocument";
import { Scaled } from "@/components/biodata/Scaled";
import { MiniPage } from "@/components/biodata/Thumbs";
import { PageShell } from "@/components/site/PageShell";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { INSPIRATIONS, SAMPLE_TODAY } from "@/lib/biodata/inspirations";
import { BORDERS, LAYOUTS, PHOTO_FRAMES } from "@/lib/design/catalog";
import { themeToDesign } from "@/lib/design/compose";
import { FONT_PAIRS } from "@/lib/design/fonts";
import { PALETTES } from "@/lib/design/palettes";
import { PATTERNS } from "@/lib/design/patterns";
import { getTheme, THEMES } from "@/lib/design/themes";

const STATS: { n: number; label: string; icon: IconName }[] = [
  { n: THEMES.length, label: "Themes", icon: "palette" },
  { n: LAYOUTS.length, label: "Layouts", icon: "layout" },
  { n: BORDERS.length - 1, label: "Borders", icon: "frame" },
  { n: PATTERNS.length - 1, label: "Patterns", icon: "flower" },
  { n: FONT_PAIRS.length, label: "Font pairs", icon: "text" },
  { n: PALETTES.length, label: "Palettes", icon: "colors" },
  { n: PHOTO_FRAMES.length, label: "Photo frames", icon: "imageComposition" },
];

const STEPS = [
  { icon: "edit" as const, title: "Fill in once", text: "Personal, education, family and preferences — in English or हिन्दी. Empty fields simply don't appear." },
  { icon: "palette" as const, title: "Design freely", text: "One click for a complete look, then change just the border, pattern, fonts or colours. Nothing you typed is lost." },
  { icon: "download" as const, title: "Download & share", text: "A print-ready A4 PDF with exact colours. Save versions and compare them before you send." },
];

export default function HomePage() {
  const hero = INSPIRATIONS[0];
  const strip = ["mughal-heritage", "rose-garden", "peacock-royale", "black-gold", "emerald-palace", "modern-minimal"].map((id) => getTheme(id));
  return (
    <PageShell>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-ui-gold-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-ui-gold-dark ring-1 ring-ui-gold/40">
              <Icon name="sparkle" size={14} /> Marriage Biodata Studio
            </p>
            <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.08] text-ui-primary sm:text-6xl">
              A biodata as beautiful as a wedding invitation.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ui-muted">
              Fill in your details once. Then mix themes, layouts, borders, patterns, fonts and colours — and watch your A4 biodata change live.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/studio" size="lg" icon="edit">
                Create your biodata
              </ButtonLink>
              <ButtonLink href="/inspiration" size="lg" variant="outline" icon="book">
                See inspiration
              </ButtonLink>
            </div>
            <p className="mt-4 max-w-md text-sm text-ui-muted">
              Free · No sign-up · Your details stay on this device. By continuing you agree to the{" "}
              <Link href="/legal/terms" className="text-ui-primary underline underline-offset-2">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/legal/privacy" className="text-ui-primary underline underline-offset-2">
                Privacy Notice
              </Link>
              .
            </p>
          </div>
          <div className="relative mx-auto max-w-full">
            <div className="absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(closest-side,rgb(197_154_62/0.28),transparent)]" />
            <div className="rotate-[1.5deg] rounded-sm shadow-[0_30px_60px_-25px_rgb(94_16_39/0.55)] max-sm:[zoom:0.74]">
              <Scaled scale={0.46}>
                <BiodataDocument design={hero.design} profile={hero.profile} photoSrc={null} page={0} today={SAMPLE_TODAY} />
              </Scaled>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="What's inside" className="border-y border-ui-border bg-ui-surface">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-5 py-6 sm:grid-cols-4 lg:grid-cols-7">
          {STATS.map((s) => (
            <li key={s.label} className="flex items-center gap-3 px-2 py-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ui-primary-soft text-ui-primary">
                <Icon name={s.icon} size={20} />
              </span>
              <span>
                <span className="block font-display text-2xl font-semibold leading-none text-ui-text">{s.n}</span>
                <span className="text-sm text-ui-muted">{s.label}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-display text-3xl font-semibold text-ui-text sm:text-4xl">How it works</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, k) => (
            <li key={s.title} className="rounded-2xl border border-ui-border bg-ui-surface p-6">
              <span className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ui-primary font-semibold text-white">{k + 1}</span>
                <Icon name={s.icon} size={22} className="text-ui-gold-dark" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-ui-primary">{s.title}</h3>
              <p className="mt-2 text-ui-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-ui-surface-2 py-14">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-semibold text-ui-text sm:text-4xl">Start from a theme you love</h2>
              <p className="mt-2 text-ui-muted">Traditional, floral, modern, luxury, cultural and artistic collections.</p>
            </div>
            <Link href="/templates" className="inline-flex items-center gap-1 font-medium text-ui-primary hover:underline">
              View all {THEMES.length} themes <Icon name="arrowRight" size={16} />
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {strip.map((t) => (
              <li key={t.id}>
                <Link href={`/studio?theme=${t.id}`} className="group block rounded-xl p-1.5 hover:bg-ui-surface">
                  <span className="flex justify-center overflow-hidden rounded-lg shadow-md ring-1 ring-ui-border transition group-hover:ring-ui-primary">
                    <MiniPage design={themeToDesign(t)} scale={0.16} />
                  </span>
                  <span className="mt-2 block text-center text-sm font-medium text-ui-text">{t.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-14 md:grid-cols-[auto_1fr] md:items-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ui-primary-soft text-ui-primary">
          <Icon name="shield" size={32} />
        </span>
        <div>
          <h2 className="font-display text-3xl font-semibold text-ui-text">Private by design</h2>
          <p className="mt-2 max-w-3xl text-ui-muted">
            No accounts, no trackers, no ads. Your details and photo are kept in your own browser and are never uploaded. Photos are re-encoded on your device so hidden
            location data is removed. Shared design links carry only the look — never your details.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
