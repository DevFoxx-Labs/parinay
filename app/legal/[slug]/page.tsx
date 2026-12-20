import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NoticeView } from "@/components/site/NoticeView";
import { getNotice, LEGAL_SLUGS } from "@/lib/legal";

export function generateStaticParams() {
  return LEGAL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/legal/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  return { title: getNotice(slug)?.title ?? "Legal" };
}

export default async function NoticePage(props: PageProps<"/legal/[slug]">) {
  const { slug } = await props.params;
  const notice = getNotice(slug, "en");
  if (!notice) notFound();
  return <NoticeView notice={notice} />;
}
