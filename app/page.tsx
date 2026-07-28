import LandingPage from "./site/landing-page";

// Reads from SQLite at request time (see lib/content.ts) — sub-millisecond
// local reads, single instance, no CDN in front, so publishing shows up
// immediately with no revalidation plumbing to build.
export const dynamic = "force-dynamic";

export default function Home() {
  return <LandingPage preview={false} />;
}
