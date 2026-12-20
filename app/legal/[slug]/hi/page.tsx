import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NoticeView } from "@/components/site/NoticeView";
import { getNotice, LEGAL_SLUGS } from "@/lib/legal";

export function generateStaticParams() {
  return LEGAL_SLUGS.filter((slug) => getNotice(slug, "hi")?.lang === "hi").map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/legal/[slug]/hi">): Promise<Metadata> {
  const { slug } = await props.params;
  return { title: getNotice(slug, "hi")?.title ?? "Legal" };
}

export default async function NoticePageHindi(props: PageProps<"/legal/[slug]/hi">) {
  const { slug } = await props.params;
  const notice = getNotice(slug, "hi");
  if (!notice || notice.lang !== "hi") notFound();
  return <NoticeView notice={notice} />;
}
