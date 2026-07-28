"use client";

import { useTransition } from "react";
import { logout } from "../../(auth)/login/actions";

export default function LogoutButton() {
  const [pending, startTransition] = useTransition();

  function handleLogout() {
    startTransition(async () => {
      await logout();
      // Hard navigation: proxy.ts must see the request fresh (no cookie) to
      // redirect to /login — a client-side push would render the public
      // "/" route instead of the login page (same class of issue as login).
      window.location.href = "/login";
    });
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={pending}
      className="w-full rounded-md px-2 py-1.5 text-left text-sm text-gray-500 hover:bg-gray-100 disabled:opacity-50"
    >
      {pending ? "Keluar…" : "Keluar"}
    </button>
  );
}
