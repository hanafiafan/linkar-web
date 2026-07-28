import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // better-sqlite3 ships a native binary — don't let the bundler try to trace it.
  serverExternalPackages: ["better-sqlite3"],
  // Dev-only: lets `next dev`'s HMR/asset requests through when testing the
  // admin subdomain locally (e.g. via a hosts-file entry before real DNS exists).
  allowedDevOrigins: ["admin.linkar.network"],
};

export default nextConfig;
