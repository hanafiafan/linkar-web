import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySession } from "./session";

// Data Access Layer: the real authorization boundary. Proxy only does an
// optimistic cookie-presence check for routing; every admin Server Action
// and the dashboard layout call this directly (Next's own auth guide
// recommends against relying on Proxy alone).
export const verifyAdminSession = cache(async () => {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE)?.value;
  const session = raw ? verifySession(raw) : null;
  if (!session) redirect("/login");
  return session;
});
