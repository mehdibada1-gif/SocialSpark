
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BookOpen,
  FolderKanban,
  UserCircle,
  MessageSquare,
  Home,
  Newspaper,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';

export function BottomNavbar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const menuItems = user
    ? [
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/projects', label: 'Projects', icon: FolderKanban },
        { href: '/community', label: 'Community', icon: MessageSquare },
        { href: '/articles', label: 'Articles', icon: Newspaper },
        { href: '/profile', label: 'Profile', icon: UserCircle },
      ]
    : [
        { href: '/', label: 'Home', icon: Home },
        { href: '/learn', label: 'Learn', icon: BookOpen },
        { href: '/articles', label: 'Articles', icon: Newspaper },
        { href: '/community', label: 'Community', icon: MessageSquare },
      ];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-background border-t border-border z-50 max-w-[400px] mx-auto rounded-b-[32px]">
      <div className="flex justify-around items-center h-full">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex flex-col items-center justify-center text-muted-foreground w-full h-full',
              pathname === item.href && 'text-primary'
            )}
          >
            <item.icon className="h-6 w-6" />
            <span className="text-xs mt-1">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
