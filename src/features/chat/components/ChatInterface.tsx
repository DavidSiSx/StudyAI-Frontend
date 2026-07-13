'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Send, Loader2, Square } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { useChatStream } from '../hooks/useChatStream';
import { ChatMessage } from './ChatMessage';
import { cn } from '@/shared/lib/utils';

export function ChatInterface({ className, roomId, documentId }: { className?: string, roomId: string, documentId?: string }) {
  const { messages, sendMessage, isTyping, stopStream } = useChatStream(roomId, documentId);
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll al último mensaje
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;
    sendMessage(inputValue.trim());
    setInputValue('');
  };

  const isStreaming = messages[messages.length - 1]?.isStreaming;

  return (
    <div className={cn(
      "flex flex-col h-full bg-[var(--color-brand-white)]/20 dark:bg-black/20 rounded-[2rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_10px_30px_-10px_rgba(40,107,51,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] border border-[var(--color-brand-white)]/30 dark:border-white/10 backdrop-blur-xl overflow-hidden",
      className
    )}>
      {/* Área de mensajes */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {isTyping && !isStreaming && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex w-fit items-center gap-2 px-6 py-4 rounded-3xl bg-[var(--color-brand-white)]/30 dark:bg-black/20 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] border border-[var(--color-brand-white)]/20"
            >
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <span className="text-sm text-muted-foreground font-medium">Analizando documento...</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Barra de entrada */}
      <div className="p-4 border-t border-[var(--color-brand-white)]/30 dark:border-white/10 bg-background/30 backdrop-blur-md">
        <form onSubmit={handleSubmit} className="relative flex items-center gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Pregúntale a tus documentos..."
            className="flex-1 rounded-full h-14 pl-6 pr-14 bg-[var(--color-brand-white)]/50 dark:bg-black/40 border border-[var(--color-brand-white)]/50 dark:border-white/10 shadow-inner focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 text-base disabled:opacity-50"
            disabled={isTyping}
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
            {isStreaming ? (
              <Button 
                type="button"
                onClick={stopStream}
                variant="default"
                size="icon" 
                className="h-10 w-10 rounded-full shadow-lg hover:scale-105 transition-transform bg-red-500 hover:bg-red-600 text-white"
                title="Detener respuesta"
              >
                <Square className="h-4 w-4 fill-current" />
              </Button>
            ) : (
              <Button 
                type="submit" 
                disabled={!inputValue.trim() || isTyping}
                size="icon" 
                className="h-10 w-10 rounded-full bg-primary shadow-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
              >
                <Send className="h-4 w-4" />
              </Button>
            )}
          </div>
        </form>
        <p className="text-center text-[11px] text-muted-foreground font-medium mt-3 pb-1">
          StudyAI puede cometer errores. Verifica siempre en el documento original.
        </p>
      </div>
    </div>
  );
}
