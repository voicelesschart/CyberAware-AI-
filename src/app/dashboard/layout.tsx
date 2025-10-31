
import { MainNav } from '@/components/main-nav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <MainNav />
      <main className="container flex-1 flex flex-col p-4 sm:p-6 lg:p-8">
          {children}
      </main>
    </div>
  );
}
