import { verifyAdminSession } from "@/lib/dal";
import Sidebar from "./_components/Sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Defense-in-depth: Proxy already gates /admin/* optimistically, but this
  // is the real authorization boundary (a matcher typo shouldn't be the
  // only thing standing between the CMS and the internet).
  await verifyAdminSession();

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans text-gray-900">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">{children}</main>
    </div>
  );
}
