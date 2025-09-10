
'use client';

import { AppHeader } from '@/components/app-header';
import { BottomNavbar } from '@/components/bottom-navbar';
import { usePathname } from 'next/navigation';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // We remove settings and profile from here, as they now exist and should have the nav bar
  const noNavRoutes = ['/some-other-path-without-nav']; 
  const showBottomNav = !noNavRoutes.some(route => pathname.startsWith(route));

  return (
    <>
      <AppHeader />
      <main className="flex-1 pb-20">
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
      {showBottomNav && <BottomNavbar />}
    </>
  );
}
