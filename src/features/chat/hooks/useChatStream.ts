import { useState, useCallback, useRef } from 'react';

export type Role = 'user' | 'assistant';

export interface Message {
  id: string;
  role: Role;
  content: string;
  isStreaming?: boolean;
  sources?: number[];
}

const FASTAPI_URL = process.env.NEXT_PUBLIC_FASTAPI_URL || 'http://127.0.0.1:8000/api/v1';

export function useChatStream(roomId: string, documentId?: string) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      content: '¡Hola! Soy tu asistente de estudio. ¿En qué te puedo ayudar hoy con tus documentos?',
      isStreaming: false,
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(async (content: string) => {
    const userMsgId = Date.now().toString();
    setMessages((prev) => [...prev, { id: userMsgId, role: 'user', content }]);
    setIsTyping(true);

    const assistantMsgId = (Date.now() + 1).toString();
    setMessages((prev) => [
      ...prev,
      { id: assistantMsgId, role: 'assistant', content: '', isStreaming: true }
    ]);

    abortControllerRef.current = new AbortController();

    try {
      const response = await fetch(`${FASTAPI_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ roomId, documentId, question: content }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok || !response.body) {
        throw new Error('Error al conectar con la IA');
      }

      setIsTyping(false);

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let done = false;

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          setMessages((prev) =>
            prev.map((msg) => {
              if (msg.id === assistantMsgId) {
                const fullContent = msg.content + chunk;
                const sourceMatch = fullContent.match(/SOURCES_DATA:(\[.*?\])/);
                if (sourceMatch) {
                  try {
                    const sources = JSON.parse(sourceMatch[1]);
                    const cleanContent = fullContent.replace(/SOURCES_DATA:\[.*?\]/, '').trim();
                    return { ...msg, content: cleanContent, sources };
                  } catch {
                    return { ...msg, content: fullContent };
                  }
                }
                return { ...msg, content: fullContent };
              }
              return msg;
            })
          );
        }
      }

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId ? { ...msg, isStreaming: false } : msg
        )
      );
    } catch (error: unknown) {
      if (error instanceof Error && error.name !== 'AbortError') {
        console.error('Chat error:', error);
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMsgId
              ? { ...msg, content: 'Lo siento, hubo un error al procesar tu solicitud.', isStreaming: false }
              : msg
          )
        );
      }
      setIsTyping(false);
    }
  }, [roomId, documentId]);

  const stopStream = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setMessages((prev) => {
        const lastMsg = prev[prev.length - 1];
        if (lastMsg && lastMsg.role === 'assistant' && lastMsg.isStreaming) {
          return prev.map(msg => msg.id === lastMsg.id ? { ...msg, isStreaming: false } : msg);
        }
        return prev;
      });
    }
  }, []);

  return {
    messages,
    sendMessage,
    isTyping,
    stopStream
  };
}
