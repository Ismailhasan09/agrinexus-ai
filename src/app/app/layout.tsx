import { BottomNav, MobileTop, Sidebar } from "@/components/AppNav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-cream-100">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <MobileTop />
        <main className="mx-auto max-w-6xl px-4 pb-28 pt-5 sm:px-6 lg:px-10 lg:pb-12 lg:pt-9">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
}
