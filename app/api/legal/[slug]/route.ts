import { getNotice, LEGAL_SLUGS } from "@/lib/legal";

export function generateStaticParams() {
  return LEGAL_SLUGS.map((slug) => ({ slug }));
}

/** GET /api/legal/{slug} — the same notice text the website renders, in every available language. */
export async function GET(_req: Request, ctx: RouteContext<"/api/legal/[slug]">) {
  const { slug } = await ctx.params;
  const en = getNotice(slug, "en");
  if (!en) return Response.json({ error: "not_found" }, { status: 404 });
  const hi = getNotice(slug, "hi");
  return Response.json(
    { slug: en.slug, version: en.version, lastUpdated: en.lastUpdated, draft: en.draft, en, hi: hi?.lang === "hi" ? hi : null },
    { headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=3600" } },
  );
}
