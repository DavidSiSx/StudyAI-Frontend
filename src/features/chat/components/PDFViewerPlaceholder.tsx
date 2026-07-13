'use client';

import { FileText, Maximize2 } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { cn } from '@/shared/lib/utils';

export function PDFViewerPlaceholder({ className, documentName, fileUrl }: { className?: string; documentName?: string; fileUrl?: string }) {
  return (
    <div className={cn(
      "flex flex-col h-full bg-[var(--color-brand-white)]/20 dark:bg-black/20 rounded-[2rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_10px_30px_-10px_rgba(40,107,51,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] border border-[var(--color-brand-white)]/30 dark:border-white/10 backdrop-blur-xl overflow-hidden",
      className
    )}>
      {/* Barra de herramientas */}
      <div className="flex items-center justify-between p-4 border-b border-[var(--color-brand-white)]/30 dark:border-white/10 bg-background/30 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FileText className="h-4 w-4" />
          </div>
          <span className="font-semibold text-sm truncate max-w-[200px] md:max-w-[300px]">
            {documentName || "Documento en Contexto"}
          </span>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-8 w-8 rounded-full"
          onClick={() => fileUrl && window.open(fileUrl, '_blank')}
          disabled={!fileUrl}
        >
          <Maximize2 className="h-4 w-4 text-muted-foreground" />
        </Button>
      </div>

      {/* Contenido del PDF o Simulado */}
      {fileUrl ? (
        <iframe src={fileUrl} className="w-full h-full flex-1 opacity-90 rounded-b-[2rem]" title="PDF Viewer" />
      ) : (
        <div className="flex-1 p-8 flex flex-col gap-6 overflow-y-auto opacity-70">
          {[1, 2, 3].map((page) => (
            <div 
              key={page} 
              className="w-full bg-white dark:bg-zinc-900 rounded-lg aspect-[1/1.4] shadow-md border border-black/5 dark:border-white/5 p-8 flex flex-col gap-4 animate-pulse"
            >
              <div className="h-6 w-3/4 bg-black/5 dark:bg-white/10 rounded-md" />
              <div className="space-y-2 mt-4">
                <div className="h-3 w-full bg-black/5 dark:bg-white/10 rounded-md" />
                <div className="h-3 w-[95%] bg-black/5 dark:bg-white/10 rounded-md" />
                <div className="h-3 w-[98%] bg-black/5 dark:bg-white/10 rounded-md" />
                <div className="h-3 w-[90%] bg-black/5 dark:bg-white/10 rounded-md" />
              </div>
              <div className="space-y-2 mt-4">
                <div className="h-3 w-full bg-black/5 dark:bg-white/10 rounded-md" />
                <div className="h-3 w-[85%] bg-black/5 dark:bg-white/10 rounded-md" />
              </div>
              {/* Imagen simulada */}
              <div className="w-full h-32 bg-black/5 dark:bg-white/10 rounded-md mt-6" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
