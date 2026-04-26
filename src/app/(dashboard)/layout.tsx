import { Header } from "@/components/header";
import { FilterBar } from "@/components/filter-bar";
import { TabNav } from "@/components/tab-nav";

// FilterBar uses useSearchParams; pages read searchParams. Both require dynamic rendering.
export const dynamic = "force-dynamic";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <FilterBar />
      <TabNav />
      <main className="px-4 sm:px-8 pt-5 sm:pt-7 pb-16 max-w-dash mx-auto">{children}</main>
    </div>
  );
}
