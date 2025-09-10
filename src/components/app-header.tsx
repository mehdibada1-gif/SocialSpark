
"use client";

import { Button } from '@/components/ui/button';
import { UserNav } from '@/components/user-nav';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { AppLogo } from './app-logo';

export function AppHeader() {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 sm:px-6 justify-between">
      <AppLogo />
      <div className="flex items-center gap-4">
        {user ? (
          <UserNav />
        ) : (
          <Button asChild>
            <Link href="/login">Login</Link>
          </Button>
        )}
      </div>
    </header>
  );
}

export function LandingHeader() {
  return (
    <header className="px-4 lg:px-6 h-14 flex items-center">
      <Link className="flex items-center justify-center" href="/">
        <AppLogo />
        <span className="sr-only">SocialSpark</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6">
        <Button asChild>
          <Link href="/login">Get Started</Link>
        </Button>
      </nav>
    </header>
  );
}
