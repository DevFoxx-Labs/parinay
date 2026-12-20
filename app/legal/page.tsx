import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { listNotices } from "@/lib/legal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Privacy & Legal" };

export default function LegalIndex() {
  const notices = listNotices();
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-10">
      <h1 className="font-display text-4xl font-semibold text-ui-primary">Privacy &amp; Legal</h1>
      <p className="mt-3 text-ui-muted">
        VivahPatra keeps your biodata on your own device. These notices explain exactly what that means.
      </p>
      <ul className="mt-8 grid gap-3">
        {notices.map((n) => (
          <li key={n.slug} className="flex flex-wrap items-center gap-3 rounded-2xl border border-ui-border bg-ui-surface p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ui-primary-soft text-ui-primary">
              <Icon name="shield" />
            </span>
            <div className="min-w-0 flex-1">
              <Link href={`/legal/${n.slug}`} className="font-medium text-ui-text hover:text-ui-primary">
                {n.title}
              </Link>
              <p className="text-sm text-ui-muted">Version {n.version}</p>
            </div>
            {n.titleHi && (
              <Link href={`/legal/${n.slug}/hi`} className="text-sm text-ui-primary hover:underline" lang="hi">
                {n.titleHi}
              </Link>
            )}
          </li>
        ))}
      </ul>

      <section className="mt-10 rounded-2xl border border-ui-border bg-ui-surface p-5" aria-labelledby="grievance">
        <h2 id="grievance" className="font-display text-2xl font-semibold text-ui-text">
          Grievance Officer
        </h2>
        <dl className="mt-3 grid gap-1 text-sm">
          <div>
            <dt className="inline text-ui-muted">Name: </dt>
            <dd className="inline">{siteConfig.grievanceOfficerName}</dd>
          </div>
          <div>
            <dt className="inline text-ui-muted">Email: </dt>
            <dd className="inline">{siteConfig.grievanceOfficerEmail}</dd>
          </div>
          <div>
            <dt className="inline text-ui-muted">Phone: </dt>
            <dd className="inline">{siteConfig.grievanceOfficerPhone}</dd>
          </div>
        </dl>
        <p className="mt-3 text-sm text-ui-muted">
          We acknowledge complaints within {siteConfig.grievanceAckHours} hours and aim to resolve them within {siteConfig.grievanceResolveDays} days. You may also
          approach the Data Protection Board of India.
        </p>
      </section>
    </div>
  );
}
