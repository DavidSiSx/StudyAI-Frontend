import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { FileText, MoreVertical, ArrowRight, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AnimatedIcon } from '@/shared/components/ui/animated-icon';

interface Document {
  id: string;
  title: string;
  status: 'ready' | 'indexing' | 'pending' | 'error';
  created_at: string;
  room_name?: string;
}

interface RecentDocumentsProps {
  documents: Document[];
  className?: string;
}

const STATUS_CONFIG = {
  ready: { label: 'Listo', class: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' },
  indexing: { label: 'Indexando...', class: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20' },
  pending: { label: 'Pendiente', class: 'bg-surface-variant text-muted-foreground dark:bg-white/10 border-transparent' },
  error: { label: 'Error', class: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20' },
};

export function RecentDocuments({ documents, className }: RecentDocumentsProps) {
  return (
    <Card className={cn(
      'group rounded-[2rem] bg-[var(--color-brand-white)]/40 dark:bg-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_15px_35px_-15px_rgba(40,107,51,0.05)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] border border-[var(--color-brand-white)]/20 dark:border-white/10 backdrop-blur-xl transition-all duration-500 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_25px_50px_-20px_rgba(40,107,51,0.1)] dark:hover:bg-white/5',
      className
    )}>
      <CardHeader className="flex flex-row items-center justify-between pb-6 pt-8 px-8">
        <CardTitle className="text-xl font-bold flex items-center gap-3">
          <div className="flex items-center justify-center h-10 w-10 rounded-2xl bg-primary/10 text-primary shadow-inner">
            <AnimatedIcon animationType="bounce">
              <FileText className="h-5 w-5" />
            </AnimatedIcon>
          </div>
          Documentos Recientes
        </CardTitle>
        <Link href="/documents" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden sm:flex rounded-xl bg-white/50 dark:bg-white/5 shadow-sm border border-[var(--color-brand-white)]/40 text-muted-foreground hover:text-foreground hover:bg-white/80 dark:border-white/10 dark:hover:bg-white/10 transition-all duration-300")}>
          Ver todos
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </CardHeader>
      <CardContent className="px-8 pb-8">
        <div className="space-y-4">
          {documents.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center bg-white/30 dark:bg-white/5 rounded-3xl border border-dashed border-primary/20">
              <FileText className="mb-3 h-10 w-10 text-muted-foreground/50" />
              <p className="text-base font-semibold text-foreground">Aún no hay documentos</p>
              <p className="text-sm text-muted-foreground mt-1">Sube un PDF para empezar a estudiar.</p>
            </div>
          ) : (
            documents.map((doc) => {
              const config = STATUS_CONFIG[doc.status];
              return (
                <div 
                  key={doc.id} 
                  className="flex items-center justify-between rounded-2xl border border-[var(--color-brand-white)]/40 p-4 transition-all duration-300 hover:bg-white/60 dark:border-white/5 dark:hover:bg-white/10 shadow-sm hover:shadow-md hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-4 overflow-hidden">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-primary/20 shadow-inner">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-bold text-foreground group-hover/item:text-primary transition-colors leading-none truncate max-w-[200px] sm:max-w-[280px]">
                        {doc.title}
                      </p>
                      <span className="text-xs text-muted-foreground font-medium">
                        {doc.created_at} &bull; Sala: {doc.room_name || 'Desconocido'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 pl-4">
                    <Badge variant="outline" className={cn('hidden sm:flex rounded-full border', config.class)}>
                      {doc.status === 'indexing' && <Loader2 className="mr-1.5 h-3 w-3 animate-spin" />}
                      {config.label}
                    </Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-variant/50 text-muted-foreground hover:bg-primary/10 hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors">
                        <MoreVertical className="h-4 w-4" />
                        <span className="sr-only">Abrir menú</span>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="rounded-xl">
                        <DropdownMenuItem className="rounded-lg p-0 cursor-pointer">
                          <Link href={`/chat?doc=${doc.id}`} className="flex w-full px-2 py-1.5">Chatear con el documento</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg p-0 cursor-pointer">
                          <Link href={`/flashcards/new?doc=${doc.id}`} className="flex w-full px-2 py-1.5">Generar Flashcards</Link>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <Link href="/documents" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "w-full mt-6 sm:hidden rounded-xl bg-white/50 dark:bg-white/5 shadow-sm border border-[var(--color-brand-white)]/40 text-muted-foreground hover:text-foreground hover:bg-white/80 dark:border-white/10 dark:hover:bg-white/10 transition-all duration-300")}>
          Ver todos
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </CardContent>
    </Card>
  );
}
