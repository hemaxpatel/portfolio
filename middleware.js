import { NextResponse } from "next/server";

// hemax.is-a.dev is now the canonical/main domain.
// Anyone hitting the old hemax.vercel.app URL gets a permanent redirect
// so Google consolidates SEO authority on a single domain instead of
// splitting it (and indexing) across two.
const CANONICAL_HOST = "hemax.is-a.dev";
const OLD_HOSTS = ["hemax.vercel.app"];

export function middleware(request) {
  const host = request.headers.get("host") || "";

  if (OLD_HOSTS.includes(host)) {
    const url = new URL(request.url);
    url.hostname = CANONICAL_HOST;
    url.port = "";
    url.protocol = "https:";
    return NextResponse.redirect(url, 308); // 308 = permanent, preserves method
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};