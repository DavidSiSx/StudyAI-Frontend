'use client';

import { Suspense, use } from 'react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ChatInterface } from '@/features/chat/components/ChatInterface';
import { PDFViewerPlaceholder } from '@/features/chat/components/PDFViewerPlaceholder';
import { useQuery } from '@tanstack/react-query';
import { fetchDocumentStatusAction } from '@/actions/room.actions';

// Client Component para acceder a searchParams con Suspense
function ChatLayout({ roomId }: { roomId: string }) {
  const searchParams = useSearchParams();
  const docId = searchParams.get('doc');
  const hasDocument = !!docId;

  const { data: documentData } = useQuery({
    queryKey: ['document', docId],
    queryFn: () => fetchDocumentStatusAction(roomId, docId!),
    enabled: hasDocument,
  });

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] w-full max-w-[1800px] mx-auto px-4 md:px-8 lg:px-10 pb-6 gap-6">
      {/* Cabecera simplificada */}
      <div className="flex items-center justify-between shrink-0 bg-[var(--color-brand-white)]/40 dark:bg-black/20 p-4 rounded-3xl border border-[var(--color-brand-white)]/30 dark:border-white/10 shadow-sm backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <Link 
            href={`/rooms/${roomId}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/50 dark:bg-white/5 text-muted-foreground hover:text-foreground hover:bg-white/80 transition-colors shadow-sm"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h2 className="text-xl font-extrabold text-foreground tracking-tight">
              StudyAI Assistant
            </h2>
            <p className="text-xs font-medium text-muted-foreground">
              {hasDocument ? `Analizando documento específico` : `Chat general de la sala`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400">
          <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider">Online</span>
        </div>
      </div>

      {/* Grid de Chat y PDF */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
        {hasDocument ? (
          <>
            <div className="hidden lg:block lg:col-span-7 xl:col-span-8 h-full min-h-0">
              <PDFViewerPlaceholder 
                documentName={documentData?.title || `Documento ID: ${docId}`} 
                fileUrl={documentData?.file_url}
                className="h-full" 
              />
            </div>
            
            {/* Interfaz de Chat (Lado Derecho) */}
            <div className="lg:col-span-5 xl:col-span-4 h-full min-h-0">
              <ChatInterface className="h-full" roomId={roomId} documentId={searchParams.get('doc') || undefined} />
            </div>
          </>
        ) : (
          /* Interfaz de Chat (Centrada sin documento) */
          <div className="lg:col-start-3 lg:col-span-8 xl:col-start-4 xl:col-span-6 h-full min-h-0">
            <ChatInterface className="h-full" roomId={roomId} documentId={searchParams.get('doc') || undefined} />
          </div>
        )}
      </div>
    </div>
  );
}

export default function ChatPage(props: { params: Promise<{ roomId: string }> }) {
  // Desenvolvemos la promesa en Next.js 15
  const params = use(props.params);
  
  return (
    <Suspense fallback={<div className="p-8 text-center animate-pulse">Cargando interfaz de chat...</div>}>
      <ChatLayout roomId={params.roomId} />
    </Suspense>
  );
}
