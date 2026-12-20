import { listNotices, noticeVersionString } from "@/lib/legal";

/** GET /api/legal — every notice with its version (shared by the website and future apps). */
export function GET() {
  return Response.json(
    { notices: listNotices(), version: noticeVersionString() },
    { headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=3600" } },
  );
}
