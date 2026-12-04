import { NextResponse } from "next/server";

/**
 * llms.txt is served in live mode only. In demo mode it answers 404,
 * the same for every visitor and crawler.
 */
export function proxy() {
  if (process.env.NEXT_PUBLIC_SITE_MODE !== "live") {
    return new NextResponse("Not found", {
      status: 404,
      headers: { "X-Robots-Tag": "noindex, nofollow", "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  return NextResponse.next();
}

export const config = { matcher: "/llms.txt" };
