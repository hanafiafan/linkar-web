// Self-check for lib/auth.ts and lib/session.ts. Run: npm run check-auth
import assert from "node:assert/strict";
import { hashPassword, verifyPassword } from "../lib/auth.ts";

process.env.SESSION_SECRET ??= "test-secret-only-for-self-check";
const { signSession, verifySession } = await import("../lib/session.ts");

const hash = hashPassword("Password1!");
assert.ok(verifyPassword("Password1!", hash), "correct password should verify");
assert.ok(!verifyPassword("wrong", hash), "wrong password should not verify");

const tampered = hash.slice(0, -1) + (hash.endsWith("0") ? "1" : "0");
assert.ok(!verifyPassword("Password1!", tampered), "tampered hash should not verify");

const cookie = signSession("admin@linkar.network");
const session = verifySession(cookie);
assert.equal(session?.email, "admin@linkar.network", "session should round-trip");

const tamperedCookie = cookie.slice(0, -1) + (cookie.endsWith("a") ? "b" : "a");
assert.equal(verifySession(tamperedCookie), null, "tampered cookie should fail");

console.log("auth self-check passed");
