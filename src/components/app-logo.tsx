
import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';

export function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 font-semibold text-foreground", className)}>
      <Sparkles className="h-6 w-6 text-primary" />
      <span>SocialSpark</span>
    </div>
  );
}
