import { NextResponse, type NextRequest } from "next/server";

/**
 * The customer catalogue (and its order + thank-you pages) is built in the ops app
 * (repo ayasha-bloom) but served publicly here at ayashablooms.com/catalog, so customers
 * never need the internal app.ayashablooms.com domain.
 *
 * We proxy /catalog/* and the ops app's own asset path (/ops-assets/*) to it. The marker
 * header tells the ops app the request came through this site, so it serves the page
 * instead of redirecting app.ayashablooms.com/catalog visitors back here.
 */
const OPS_ORIGIN = process.env.OPS_ORIGIN ?? "https://app.ayashablooms.com";

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  // Old Malay path → English catalogue path.
  if (pathname === "/katalog" || pathname.startsWith("/katalog/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/katalog/, "/catalog");
    return NextResponse.redirect(url, 308);
  }
  const headers = new Headers(request.headers);
  headers.set("x-ayasha-site", "1");
  const target = new URL(`${pathname}${search}`, OPS_ORIGIN);
  // Fallback marker in case a proxy hop drops custom headers.
  if (!pathname.startsWith("/ops-assets/")) target.searchParams.set("_via", "site");
  return NextResponse.rewrite(target, { request: { headers } });
}

export const config = {
  matcher: ["/catalog", "/catalog/:path*", "/katalog", "/katalog/:path*", "/ops-assets/:path*"],
};
