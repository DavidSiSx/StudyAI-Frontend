'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, RotateCw, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useQuery } from '@tanstack/react-query';
import { getMyRoomsAction } from '@/actions/room.actions';

const FASTAPI_URL = process.env.NEXT_PUBLIC_FASTAPI_URL || 'http://localhost:8000/api/v1';

interface Flashcard {
  id: number;
  front: string;
  back: string;
}

interface FlashcardDeck {
  title: string;
  cards: Flashcard[];
}

export default function FlashcardsPage() {
  const [selectedRoomId, setSelectedRoomId] = useState<string>('');
  const [deck, setDeck] = useState<FlashcardDeck | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [cardCount, setCardCount] = useState(3);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const { data: rooms = [], isLoading: isLoadingRooms } = useQuery({
    queryKey: ['my_rooms'],
    queryFn: () => getMyRoomsAction(),
  });

  const handleGenerateFlashcards = async () => {
    if (!selectedRoomId) return;
    setIsGenerating(true);
    setError('');
    setDeck(null);
    try {
      const response = await fetch(`${FASTAPI_URL}/flashcards`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId: selectedRoomId, count: cardCount })
      });
      if (!response.ok) throw new Error('Error al generar las flashcards');
      const data = await response.json();
      const rawCards = data.data || [];

      const formattedDeck: FlashcardDeck = {
        title: 'Mazo Generado por IA',
        cards: rawCards.map((c: Record<string, unknown>, i: number) => ({
          id: i,
          front: (c.front as string) || 'Pregunta sin texto',
          back: (c.back as string) || 'Respuesta sin texto'
        }))
      };

      setDeck(formattedDeck);
      setCurrentIndex(0);
      setIsFlipped(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setIsGenerating(false);
    }
  };

  const currentCard = deck?.cards?.[currentIndex];

  const handleNext = () => {
    if (deck && currentIndex < deck.cards.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev + 1), 150);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev - 1), 150);
    }
  };

  if (!deck) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[calc(100vh-6rem)] p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[3rem] bg-[var(--color-brand-white)]/40 dark:bg-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_25px_50px_-12px_rgba(40,107,51,0.15)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] border border-[var(--color-brand-white)]/30 dark:border-white/10 backdrop-blur-2xl p-12 max-w-lg w-full text-center"
        >
          <BrainCircuit className="h-12 w-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-extrabold text-foreground tracking-tight mb-4">Genera Flashcards</h2>
          <p className="text-muted-foreground mb-8">Selecciona una sala para generar un mazo de estudio basado en tus documentos.</p>
          
          {isLoadingRooms ? (
             <div className="flex justify-center"><Loader2 className="animate-spin text-primary h-8 w-8" /></div>
          ) : (
            <div className="flex flex-col gap-4">
              <select 
                className="w-full p-4 rounded-2xl bg-[var(--color-brand-white)]/60 dark:bg-black/40 border border-[var(--color-brand-white)]/50 focus:ring-2 focus:ring-primary outline-none"
                value={selectedRoomId}
                onChange={(e) => setSelectedRoomId(e.target.value)}
              >
                <option value="" disabled>Selecciona una sala...</option>
                {rooms.map((r: { id: string; name: string }) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>

              <div className="flex flex-col gap-3 w-full">
                <label className="text-sm font-bold text-foreground/80 text-left">Número de tarjetas</label>
                <div className="flex items-center justify-between gap-2 p-1 rounded-2xl bg-black/5 dark:bg-white/5 border border-[var(--color-brand-white)]/20 dark:border-white/5 shadow-inner">
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setCardCount(num)}
                      className={cn(
                        "flex-1 py-2 rounded-xl text-sm font-bold transition-all duration-300",
                        cardCount === num 
                          ? "bg-primary text-primary-foreground shadow-[0_5px_15px_-5px_rgba(40,107,51,0.5)] scale-[1.02]" 
                          : "text-muted-foreground hover:bg-black/5 dark:hover:bg-white/5 hover:text-foreground"
                      )}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <Button 
                onClick={handleGenerateFlashcards} 
                disabled={!selectedRoomId || isGenerating}
                className="rounded-2xl h-14 text-lg font-bold shadow-lg"
              >
                {isGenerating ? <><Loader2 className="mr-2 animate-spin h-5 w-5" /> Generando...</> : `Generar ${cardCount} Flashcards`}
              </Button>
              {error && <p className="text-red-500 mt-2 font-medium">{error}</p>}
            </div>
          )}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full w-full max-w-[1200px] mx-auto p-6 md:p-10 gap-10 items-center justify-center min-h-[calc(100vh-6rem)]">
      <div className="text-center w-full flex justify-between items-center px-4">
        <Button onClick={() => setDeck(null)} variant="outline" className="rounded-xl">
           <ArrowLeft className="mr-2 h-4 w-4" /> Volver
        </Button>
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl flex items-center justify-center gap-3">
            <BrainCircuit className="h-8 w-8 text-primary" />
            Flashcards de Estudio
          </h2>
          <p className="text-lg text-muted-foreground mt-2 font-medium">
            Mazo: {deck.title} ({currentIndex + 1} de {deck.cards.length})
          </p>
        </div>
        <div className="w-[100px]" /> {/* Spacer to center title */}
      </div>

      {/* Card Contenedor 3D */}
      <div className="relative w-full max-w-2xl h-[400px] perspective-[1000px]">
        {currentCard && (
          <motion.div
            className="w-full h-full relative preserve-3d cursor-pointer"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            onClick={() => setIsFlipped(!isFlipped)}
          >
            {/* Frente */}
            <div className="absolute w-full h-full backface-hidden rounded-[3rem] bg-[var(--color-brand-white)]/40 dark:bg-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_25px_50px_-12px_rgba(40,107,51,0.15)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] border border-[var(--color-brand-white)]/30 dark:border-white/10 backdrop-blur-2xl flex flex-col items-center justify-center p-10 text-center">
              <span className="absolute top-8 left-8 text-xs font-bold uppercase tracking-widest text-primary/50">Pregunta</span>
              <h3 className="text-3xl font-bold text-foreground leading-tight">
                {currentCard.front}
              </h3>
              <div className="absolute bottom-8 text-sm font-medium text-muted-foreground flex items-center gap-2">
                <RotateCw className="h-4 w-4" /> Haz clic para girar
              </div>
            </div>

            {/* Dorso (Respuesta) */}
            <div className="absolute w-full h-full backface-hidden rounded-[3rem] bg-primary/10 dark:bg-primary/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_25px_50px_-12px_rgba(40,107,51,0.2)] border border-primary/20 backdrop-blur-2xl flex flex-col items-center justify-center p-10 text-center [transform:rotateY(180deg)] overflow-y-auto">
              <span className="absolute top-8 left-8 text-xs font-bold uppercase tracking-widest text-primary/70">Respuesta</span>
              <p className="text-2xl font-semibold text-foreground leading-relaxed">
                {currentCard.back}
              </p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Controles */}
      <div className="flex items-center gap-6 mt-4">
        <Button 
          variant="outline" 
          size="lg"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="rounded-2xl h-14 w-14 p-0 border-[var(--color-brand-white)]/40 bg-[var(--color-brand-white)]/40 hover:bg-[var(--color-brand-white)]/80 backdrop-blur-md"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <Button 
          onClick={() => setIsFlipped(!isFlipped)}
          className="rounded-2xl h-14 px-8 text-lg font-bold shadow-lg bg-primary hover:bg-primary/90 hover:scale-105 transition-all"
        >
          Girar Tarjeta
        </Button>
        <Button 
          variant="outline" 
          size="lg"
          onClick={handleNext}
          disabled={!deck || currentIndex === deck.cards.length - 1}
          className="rounded-2xl h-14 w-14 p-0 border-[var(--color-brand-white)]/40 bg-[var(--color-brand-white)]/40 hover:bg-[var(--color-brand-white)]/80 backdrop-blur-md"
        >
          <ArrowRight className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}
