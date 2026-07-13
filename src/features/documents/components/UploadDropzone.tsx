'use client';

import { useState, useRef } from 'react';
import { UploadCloud } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/shared/lib/utils';
// Si tienes un componente Toast o sonner para errores, úsalo. Por ahora usaremos un simple alert o puedes integrar toast.
// import { toast } from 'sonner';

interface UploadDropzoneProps {
  onFileAccepted: (file: File) => void;
  className?: string;
}

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export function UploadDropzone({ onFileAccepted, className }: UploadDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File): string | null => {
    if (file.type !== 'application/pdf') {
      return 'Solo se permiten archivos PDF';
    }
    if (file.size > MAX_FILE_SIZE) {
      return `El archivo supera el límite de 50 MB`;
    }
    return null;
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processFile = (file: File | undefined) => {
    if (!file) return;
    setError(null);
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      // toast.error(validationError); // Integration later
      return;
    }
    onFileAccepted(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    processFile(files[0]);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
    // Clear input so same file can be uploaded again if needed
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      className={cn(
        "flex flex-col items-center justify-center h-full min-h-[300px] rounded-[2rem] border-2 border-dashed transition-all duration-300 p-8 text-center cursor-pointer relative overflow-hidden",
        isDragging
          ? "border-primary bg-primary/10 shadow-[inset_0_0_50px_rgba(40,107,51,0.2)]"
          : "border-primary/20 bg-[var(--color-brand-white)]/40 dark:bg-white/5 hover:border-primary/50 hover:bg-[var(--color-brand-white)]/60 dark:hover:bg-white/10 backdrop-blur-xl",
        className
      )}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleChange}
        accept="application/pdf"
        className="hidden"
      />
      <div
        className={cn(
          "flex h-20 w-20 items-center justify-center rounded-3xl mb-6 transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]",
          isDragging
            ? "bg-primary text-primary-foreground scale-110"
            : "bg-[var(--color-brand-white)]/80 dark:bg-black/40 text-primary border border-white/50 dark:border-white/10"
        )}
      >
        <UploadCloud className="h-10 w-10" />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-2">Sube un nuevo PDF</h3>
      <p className="text-sm font-medium text-muted-foreground mb-6 max-w-[250px]">
        Arrastra y suelta tu documento aquí, o haz clic para explorar.
      </p>
      
      <Button
        variant="secondary"
        className="rounded-xl px-8 font-semibold shadow-sm pointer-events-none"
      >
        Explorar archivos
      </Button>
      
      {error && (
        <p className="text-sm text-red-500 font-semibold mt-4 bg-red-50 dark:bg-red-950/30 px-3 py-1 rounded-full border border-red-200 dark:border-red-900/50">
          {error}
        </p>
      )}
      
      {!error && (
        <p className="text-xs text-muted-foreground mt-4 font-medium">
          Solo archivos .pdf (Máx. 50MB)
        </p>
      )}
    </div>
  );
}
