'use client';

import { FileText, MoreVertical, MessageSquare, BrainCircuit, FileSignature, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { IndexingBadge, DocumentStatus } from './IndexingBadge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { cn } from '@/shared/lib/utils';
import Link from 'next/link';
import { useIndexingStatus } from '@/lib/hooks/useIndexingStatus';

export interface DocumentType {
  id: string;
  title: string;
  status: DocumentStatus;
  created_at: string;
  uploader_name?: string;
  size_bytes?: number;
  page_count?: number;
  file_url?: string;
}

interface DocumentCardProps {
  document: DocumentType;
  roomId: string;
  onDelete?: (id: string) => void;
}

export function DocumentCard({ document: initialDocument, roomId, onDelete }: DocumentCardProps) {
  const { data: polledDocument } = useIndexingStatus(roomId, initialDocument.id, initialDocument.status);
  
  // Si el polling devuelve datos, los usamos, si no, usamos los iniciales
  const document = polledDocument ?? initialDocument;
  const isReady = document.status === 'ready';

  const formatSize = (bytes?: number) => {
    if (!bytes) return 'Desconocido';
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <Card className="group flex flex-col justify-between rounded-[1.5rem] bg-[var(--color-brand-white)]/40 dark:bg-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_10px_20px_-10px_rgba(40,107,51,0.05)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] border border-[var(--color-brand-white)]/20 dark:border-white/10 backdrop-blur-xl transition-all duration-300 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_15px_30px_-15px_rgba(40,107,51,0.1)] dark:hover:bg-white/5 hover:-translate-y-1">
      <CardHeader className="flex flex-row items-start justify-between pb-2 space-y-0 relative">
        <div className="flex items-start gap-3 w-full pr-8">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]">
            <FileText className="h-5 w-5" />
          </div>
          <div className="flex flex-col overflow-hidden">
            <CardTitle 
              className="text-base font-bold line-clamp-2 leading-tight group-hover:text-primary transition-colors" 
              title={document.title}
            >
              {document.title}
            </CardTitle>
            <span className="text-xs text-muted-foreground mt-1 font-medium">
              {document.created_at} • {document.uploader_name || 'Desconocido'}
            </span>
          </div>
        </div>

        <div className="absolute right-4 top-4">
          <DropdownMenu>
            <DropdownMenuTrigger className={cn("inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-8 w-8 rounded-full")}>
                <MoreVertical className="h-4 w-4 text-muted-foreground" />
                <span className="sr-only">Abrir menú</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 rounded-xl bg-surface/95 backdrop-blur-xl border-white/20">
              <DropdownMenuItem disabled={!isReady}>
                <Link href={`/rooms/${roomId}/chat?doc=${document.id}`} className="cursor-pointer font-medium w-full flex items-center">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Chatear
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem disabled={!isReady}>
                <Link href={`/flashcards?doc=${document.id}`} className="cursor-pointer font-medium w-full flex items-center">
                  <BrainCircuit className="mr-2 h-4 w-4" />
                  Generar Flashcards
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem disabled={!isReady} className="cursor-pointer font-medium">
                <FileSignature className="mr-2 h-4 w-4" />
                Generar Resumen
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-border/50" />
              <DropdownMenuItem 
                onClick={() => onDelete?.(document.id)}
                className="text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950/30 cursor-pointer font-semibold"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Eliminar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      
      <CardFooter className="pt-4 border-t border-[var(--color-brand-white)]/30 dark:border-white/5 mt-2 flex items-center justify-between">
        <IndexingBadge status={document.status} />
        
        {isReady && (
          <Link href={`/rooms/${roomId}/chat?doc=${document.id}`}>
            <Button size="sm" variant="ghost" className="h-8 px-2 text-xs font-semibold hover:bg-primary/10 hover:text-primary">
              Abrir
            </Button>
          </Link>
        )}
      </CardFooter>
    </Card>
  );
}
