"use server";

import { cookies } from "next/headers";
import { verifyPassword } from "@/lib/auth";
import { SESSION_COOKIE, SESSION_MAX_AGE, signSession } from "@/lib/session";
import { clearAttempts, isRateLimited, recordFailure } from "@/lib/rate-limit";

export type LoginState = { error?: string; success?: boolean } | undefined;

export async function login(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");

  if (isRateLimited(email)) {
    return { error: "Terlalu banyak percobaan gagal. Coba lagi dalam beberapa menit." };
  }

  const adminEmail = (process.env.ADMIN_EMAIL || "").toLowerCase();
  const adminHash = process.env.ADMIN_PASSWORD_HASH || "";

  if (!adminEmail || !adminHash || email !== adminEmail || !verifyPassword(password, adminHash)) {
    recordFailure(email);
    return { error: "Email atau password salah." };
  }

  clearAttempts(email);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, signSession(adminEmail), {
    httpOnly: true,
    // Secure cookies are silently dropped by browsers over plain HTTP on
    // any host but literal "localhost" — only require it in production,
    // where Coolify/Traefik terminates real HTTPS on admin.linkar.network.
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  });
  // Not using next/navigation's redirect() here: its client-side "push"
  // navigation bypasses proxy.ts's host-based rewrite (it renders the
  // public "/" route instead of the rewritten dashboard). A real
  // window.location navigation from the client re-hits proxy fresh.
  return { success: true };
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
