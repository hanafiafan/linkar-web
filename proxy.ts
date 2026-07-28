import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

// Next.js 16 renamed "middleware" to "proxy" (same file-level convention,
// runs on Node.js by default now). Splits the two hostnames pointing at
// this single deployment: linkar.network (public site) vs
// admin.linkar.network (CMS), transparently rewritten to /admin/*.
//
// This is only an optimistic check (cookie presence + signature). The real
// authorization boundary is lib/dal.ts, called from every admin Server
// Action and the dashboard layout.
export function proxy(req: NextRequest) {
  const host = (req.headers.get("host") || "").split(":")[0];
  const { pathname } = req.nextUrl;

  if (host !== "admin.linkar.network") {
    if (pathname.startsWith("/admin")) {
      return NextResponse.redirect(new URL("/", req.url));
    }
    return NextResponse.next();
  }

  const target = pathname === "/" ? "/admin" : `/admin${pathname}`;
  const isLoginPath = target === "/admin/login";

  const cookie = req.cookies.get(SESSION_COOKIE)?.value;
  const authed = !!cookie && verifySession(cookie) !== null;

  if (!authed && !isLoginPath) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  if (authed && isLoginPath) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  const url = req.nextUrl.clone();
  url.pathname = target;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.png|img/|media/).*)",
  ],
};
