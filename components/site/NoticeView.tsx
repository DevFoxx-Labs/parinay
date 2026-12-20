import Link from "next/link";
import type { Notice } from "@/lib/legal";

export function NoticeView({ notice }: { notice: Notice }) {
  const other = notice.lang === "en" ? "hi" : "en";
  return (
    <article lang={notice.lang} className="mx-auto w-full max-w-3xl px-5 py-10">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-ui-muted">
        <Link href="/legal" className="hover:text-ui-primary">
          Privacy &amp; Legal
        </Link>{" "}
        / {notice.title}
      </nav>
      <h1 className="font-display text-4xl font-semibold text-ui-primary">{notice.title}</h1>
      <p className="mt-2 text-sm text-ui-muted">
        Version {notice.version} · Last updated {notice.lastUpdated}
        {notice.availableLangs.includes(other) && (
          <>
            {" · "}
            <Link className="text-ui-primary underline underline-offset-2" href={`/legal/${notice.slug}${other === "hi" ? "/hi" : ""}`}>
              {other === "hi" ? "हिन्दी में पढ़ें" : "Read in English"}
            </Link>
          </>
        )}
      </p>
      {notice.draft && (
        <p className="mt-4 rounded-xl border border-ui-gold/50 bg-ui-warn-soft px-4 py-3 text-sm text-ui-warn">
          Draft text awaiting legal review. Details marked “TO BE CONFIRMED” will be filled in before launch.
        </p>
      )}
      <p className="mt-6 text-lg text-ui-text">{notice.summary}</p>
      <div className="mt-8 space-y-8">
        {notice.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-display text-2xl font-semibold text-ui-text">{s.heading}</h2>
            <div className="mt-3 space-y-3 text-[15px] leading-7 text-ui-text/90">
              {s.body.map((para, k) => (
                <p key={k}>{para}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
