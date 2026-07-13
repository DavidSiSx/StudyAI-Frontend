'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Home, 
  BrainCircuit, 
  FileText
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const NAV_ITEMS = [
  { name: 'Inicio', href: '/dashboard', icon: Home },
  { name: 'Mis Salas', href: '/rooms', icon: FileText },
  { name: 'Flashcards', href: '/flashcards', icon: BrainCircuit },
  { name: 'Quizzes', href: '/quizzes', icon: LayoutDashboard },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-4 md:left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center py-4 px-2.5 rounded-full bg-[var(--color-brand-white)]/40 dark:bg-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_20px_60px_-15px_rgba(40,107,51,0.2)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_20px_60px_-15px_rgba(0,0,0,0.5)] border border-[var(--color-brand-white)]/30 dark:border-white/10 backdrop-blur-2xl">
      {/* Logo Píldora */}
      <Link href="/dashboard" className="mb-6 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/30 transition-transform hover:scale-105 active:scale-95">
        S
      </Link>

      {/* Navigation Capsule */}
      <TooltipProvider>
        <nav className="flex flex-col gap-3">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Tooltip key={item.href}>
                <TooltipTrigger 
                  render={<Link href={item.href} prefetch={true} />}
                  className={cn(
                    'group relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300',
                    isActive
                      ? 'bg-[var(--color-brand-white)]/90 text-primary dark:bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_5px_15px_-5px_rgba(40,107,51,0.3)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] border border-white/50 dark:border-white/5'
                      : 'text-muted-foreground hover:bg-[var(--color-brand-white)]/60 hover:text-foreground dark:hover:bg-white/5 border border-transparent'
                  )}
                >
                  <item.icon
                    className={cn(
                      'h-5 w-5 transition-transform duration-300',
                      isActive ? 'scale-110' : 'group-hover:scale-110'
                    )}
                  />
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={16} className="rounded-xl border-[var(--color-brand-white)]/40 bg-[var(--color-brand-white)]/80 backdrop-blur-lg font-semibold text-foreground dark:border-white/10 dark:bg-black/60 shadow-lg">
                  {item.name}
                </TooltipContent>
              </Tooltip>
            );
          })}
        </nav>
      </TooltipProvider>
    </aside>
  );
}
