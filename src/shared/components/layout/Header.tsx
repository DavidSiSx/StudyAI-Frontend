'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bell } from 'lucide-react';
import { logoutAction } from '@/actions/auth.actions';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function Header() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    logout(); // Clear client state
    await logoutAction(); // Clear server cookie
    router.push('/login'); // Redirect to login
  };

  return (
    <header className="fixed top-6 right-6 z-50 flex h-14 items-center gap-4 rounded-full bg-[var(--color-brand-white)]/40 dark:bg-black/20 px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_15px_40px_-10px_rgba(40,107,51,0.15)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_15px_40px_-10px_rgba(0,0,0,0.5)] border border-[var(--color-brand-white)]/30 dark:border-white/10 backdrop-blur-2xl">
      
      {/* Notificaciones */}
      <DropdownMenu>
        <DropdownMenuTrigger className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/40 dark:bg-white/5 text-muted-foreground hover:bg-white/80 dark:hover:bg-white/10 transition-colors">
          <Bell className="h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64 rounded-2xl p-2 shadow-xl border-[var(--color-brand-white)]/40 bg-[var(--color-brand-white)]/80 backdrop-blur-xl dark:border-white/10 dark:bg-black/80">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="font-bold px-2 py-2 text-sm text-foreground">
              Tus Notificaciones
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator className="bg-border/40 dark:bg-white/10" />
          <div className="py-6 text-center flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <Bell className="h-6 w-6 opacity-20" />
            <p className="text-sm font-medium">No tienes invitaciones pendientes.</p>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Divisor */}
      <div className="h-6 w-px bg-border/40 dark:bg-white/10" />

      {/* Perfil */}
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-3 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary pl-1 pr-3 py-1 hover:bg-white/40 dark:hover:bg-white/5 transition-colors">
          <Avatar className="h-8 w-8 rounded-full border border-[var(--color-brand-white)]/50 dark:border-white/10 shadow-sm">
            <AvatarImage src={`https://api.dicebear.com/7.x/notionists/svg?seed=${user?.name || 'User'}`} />
            <AvatarFallback>{user?.name?.[0]?.toUpperCase() || 'U'}</AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium text-foreground hidden sm:block">
            {user?.name || 'Usuario'}
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56 rounded-2xl p-2 shadow-xl border-[var(--color-brand-white)]/40 bg-[var(--color-brand-white)]/80 backdrop-blur-xl dark:border-white/10 dark:bg-black/80">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="font-normal px-2 py-2">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none text-foreground">{user?.name || 'Usuario'}</p>
                <p className="text-xs leading-none text-muted-foreground">{user?.email || 'usuario@ejemplo.com'}</p>
              </div>
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator className="bg-border/40 dark:bg-white/10" />

          <DropdownMenuSeparator className="bg-border/40 dark:bg-white/10" />
          <DropdownMenuItem onClick={handleLogout} className="rounded-xl px-2 py-2 text-red-600 focus:bg-red-50 focus:text-red-600 dark:text-red-400 dark:focus:bg-red-950/30 cursor-pointer">
            Cerrar Sesión
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
