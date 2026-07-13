'use client';

import { motion, Variants } from 'framer-motion';
import { ArrowLeft, Plus } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { UploadDropzone } from '@/features/documents/components/UploadDropzone';
import { DocumentGrid } from '@/features/documents/components/DocumentGrid';
import { useRoomDocuments } from '@/lib/hooks/useRoomDocuments';
import { RoomMembersDialog } from './components/RoomMembersDialog';

import { useQuery } from '@tanstack/react-query';
import { getRoomDetailsAction } from '@/actions/room.actions';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function RoomDetailsPage() {
  const params = useParams();
  const roomId = params.roomId as string;
  
  const { data: roomDetails, isLoading, error } = useQuery({
    queryKey: ['room', roomId],
    queryFn: () => getRoomDetailsAction(roomId),
  });
  
  const { documents, uploadDocument, isUploading, deleteDocument } = useRoomDocuments(roomId);

  const handleUpload = (file: File) => {
    uploadDocument({ roomId, file });
  };

  const handleDelete = (docId: string) => {
    deleteDocument(docId);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full min-h-[500px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !roomDetails) {
    return (
      <div className="flex justify-center items-center h-full min-h-[500px]">
        <p className="text-destructive font-semibold">Error al cargar la sala.</p>
      </div>
    );
  }

  const room = roomDetails.room;

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-8 p-6 md:p-10 lg:p-12 w-full max-w-[1600px] mx-auto min-h-full"
    >
      {/* Cabecera */}
      <motion.div variants={itemVariants} className="flex flex-col gap-4">
        <Link 
          href="/rooms" 
          className="inline-flex items-center text-sm font-semibold text-muted-foreground hover:text-primary transition-colors w-fit"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver a Mis Salas
        </Link>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              {room.name}
            </h2>
            <p className="text-lg text-muted-foreground mt-2 font-medium">
              {room.description}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <Link 
              href={`/rooms/${roomId}/chat`}
              className={cn(buttonVariants({ variant: "outline" }), "w-full sm:w-auto rounded-2xl px-6 py-6 font-bold bg-[var(--color-brand-white)]/60 dark:bg-primary/10 border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground shadow-lg backdrop-blur-md transition-all")}
            >
              Habla con todos tus documentos a la vez
            </Link>
            <RoomMembersDialog roomId={roomId} members={(room.members as Record<string, unknown>[]) || []} />
          </div>
        </div>
      </motion.div>

      {/* Grid Principal */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Dropzone (Subida de Archivos) */}
        <div className="lg:col-span-5 xl:col-span-4 h-full">
          <UploadDropzone 
            onFileAccepted={handleUpload} 
            className="h-full"
          />
        </div>

        {/* Lista de Documentos */}
        <div className="lg:col-span-7 xl:col-span-8 h-full">
          <DocumentGrid 
            documents={documents}
            roomId={roomId}
            onDeleteDocument={handleDelete}
            className="h-full"
          />
        </div>

      </motion.div>
    </motion.div>
  );
}
