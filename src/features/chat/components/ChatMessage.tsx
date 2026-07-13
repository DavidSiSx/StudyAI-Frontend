'use client';

import { motion } from 'framer-motion';
import { Bot, User } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { type Message } from '../hooks/useChatStream';

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isAssistant = message.role === 'assistant';

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={cn(
        "flex gap-4 p-4 rounded-3xl",
        isAssistant 
          ? "w-full bg-[var(--color-brand-white)]/30 dark:bg-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] border border-[var(--color-brand-white)]/20 dark:border-white/10 backdrop-blur-xl"
          : "w-fit max-w-[85%] ml-auto bg-primary/5 dark:bg-primary/10 border border-primary/10 flex-row-reverse"
      )}
    >
      <div className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]",
        isAssistant ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
      )}>
        {isAssistant ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
      </div>
      
      <div className={cn(
        "flex flex-col flex-1 gap-1 min-w-0 pt-2",
        !isAssistant && "items-end"
      )}>
        <span className="text-sm font-bold text-foreground/80 px-1">
          {isAssistant ? 'StudyAI' : 'Tú'}
        </span>
        
        <div className={cn(
          "text-[15px] leading-relaxed text-foreground/90 whitespace-pre-wrap px-1",
          !isAssistant && "text-right"
        )}>
          {message.content}
          {message.isStreaming && (
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-2 h-4 ml-1 bg-primary align-middle rounded-sm"
            />
          )}
        </div>

        {message.sources && message.sources.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3 px-1">
            {message.sources.map((source, idx) => (
              <div 
                key={idx}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--color-brand-white)]/50 dark:bg-black/40 border border-[var(--color-brand-white)]/60 dark:border-white/10 text-xs font-bold text-primary shadow-sm backdrop-blur-md"
              >
                <div className="h-1.5 w-1.5 rounded-full bg-primary/60" />
                Pág {source}
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
