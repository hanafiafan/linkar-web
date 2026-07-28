// Usage: npm run hash-password -- 'Password1!'
// Prints the ADMIN_PASSWORD_HASH value to paste into Coolify's env vars.
import { hashPassword } from "../lib/auth.ts";

const password = process.argv[2];
if (!password) {
  console.error("Usage: npm run hash-password -- '<password>'");
  process.exit(1);
}
console.log(hashPassword(password));
