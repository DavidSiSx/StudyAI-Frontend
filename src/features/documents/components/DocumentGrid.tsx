'use client';

import { FileX2 } from 'lucide-react';
import { DocumentCard, DocumentType } from './DocumentCard';
import { cn } from '@/shared/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface DocumentGridProps {
  documents: DocumentType[];
  roomId: string;
  onDeleteDocument?: (id: string) => void;
  className?: string;
}

export function DocumentGrid({ documents, roomId, onDeleteDocument, className }: DocumentGridProps) {
  if (documents.length === 0) {
    return (
      <div className={cn(
        "flex flex-col items-center justify-center h-full min-h-[300px] text-center bg-[var(--color-brand-white)]/30 dark:bg-white/5 rounded-3xl border border-dashed border-primary/20 backdrop-blur-md",
        className
      )}>
        <FileX2 className="mb-4 h-12 w-12 text-muted-foreground/50" />
        <p className="text-xl font-bold text-foreground">Aún no hay documentos</p>
        <p className="text-base text-muted-foreground mt-2 max-w-sm">
          Sube tu primer PDF usando el área de la izquierda para comenzar a estudiar con IA.
        </p>
      </div>
    );
  }

  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 gap-4 auto-rows-max", className)}>
      <AnimatePresence>
        {documents.map((doc) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            layout
          >
            <DocumentCard 
              document={doc} 
              roomId={roomId}
              onDelete={onDeleteDocument} 
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
