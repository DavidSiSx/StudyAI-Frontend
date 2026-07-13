'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, CheckCircle2, XCircle, ArrowRight, RotateCcw, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Confetti from 'react-confetti';
import { useQuery } from '@tanstack/react-query';
import { getMyRoomsAction } from '@/actions/room.actions';

const FASTAPI_URL = process.env.NEXT_PUBLIC_FASTAPI_URL || 'http://localhost:8000/api/v1';

interface QuizQuestion {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
}

interface Quiz {
  title: string;
  questions: QuizQuestion[];
}

export default function QuizzesPage() {
  const [selectedRoomId, setSelectedRoomId] = useState<string>('');
  const [quizData, setQuizData] = useState<Quiz | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [questionCount, setQuestionCount] = useState(5);

  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Obtener salas del usuario
  const { data: rooms = [], isLoading: isLoadingRooms } = useQuery({
    queryKey: ['my_rooms'],
    queryFn: () => getMyRoomsAction(),
  });

  const handleGenerateQuiz = async () => {
    if (!selectedRoomId) return;
    setIsGenerating(true);
    setError('');
    setQuizData(null);
    try {
      const response = await fetch(`${FASTAPI_URL}/quizzes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId: selectedRoomId, count: questionCount })
      });
      if (!response.ok) throw new Error('Error al generar el quiz');
      const data = await response.json();
      const rawQuestions = data.data || [];
      
      const formattedQuiz: Quiz = {
        title: 'Quiz de Estudio Automático',
        questions: rawQuestions.map((q: Record<string, unknown>, i: number) => {
          // Find the index of the correct answer within the options array
          const options = (q.options as string[]) || [];
          const correctIdx = options.indexOf(q.correct_answer as string);
          return {
            id: i,
            text: (q.question as string) || 'Pregunta sin texto',
            options: options,
            correctIndex: correctIdx !== -1 ? correctIdx : 0
          };
        })
      };

      setQuizData(formattedQuiz);
      setCurrentQuestionIdx(0);
      setSelectedOption(null);
      setIsAnswered(false);
      setScore(0);
      setIsFinished(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectOption = (index: number) => {
    if (isAnswered || !quizData) return;
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === quizData.questions[currentQuestionIdx].correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (!quizData) return;
    if (currentQuestionIdx < quizData.questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  if (!quizData) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[calc(100vh-6rem)] p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[3rem] bg-[var(--color-brand-white)]/40 dark:bg-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_25px_50px_-12px_rgba(40,107,51,0.15)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] border border-[var(--color-brand-white)]/30 dark:border-white/10 backdrop-blur-2xl p-12 max-w-lg w-full text-center"
        >
          <LayoutDashboard className="h-12 w-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-extrabold text-foreground tracking-tight mb-4">Genera un Quiz</h2>
          <p className="text-muted-foreground mb-8">Selecciona una sala para generar preguntas basadas en tus documentos.</p>
          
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
                <label className="text-sm font-bold text-foreground/80 text-left">Número de preguntas</label>
                <div className="grid grid-cols-5 gap-2 p-1.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-[var(--color-brand-white)]/20 dark:border-white/5 shadow-inner">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setQuestionCount(num)}
                      className={cn(
                        "py-2 rounded-xl text-sm font-bold transition-all duration-300",
                        questionCount === num 
                          ? "bg-primary text-primary-foreground shadow-[0_5px_15px_-5px_rgba(40,107,51,0.5)] scale-[1.05]" 
                          : "text-muted-foreground hover:bg-black/5 dark:hover:bg-white/5 hover:text-foreground"
                      )}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <Button 
                onClick={handleGenerateQuiz} 
                disabled={!selectedRoomId || isGenerating}
                className="rounded-2xl h-14 text-lg font-bold shadow-lg"
              >
                {isGenerating ? <><Loader2 className="mr-2 animate-spin h-5 w-5" /> Generando...</> : `Generar ${questionCount} Preguntas`}
              </Button>
              {error && <p className="text-red-500 mt-2 font-medium">{error}</p>}
            </div>
          )}
        </motion.div>
      </div>
    );
  }

  const question = quizData.questions[currentQuestionIdx];

  if (isFinished) {
    const percentage = Math.round((score / quizData.questions.length) * 100);
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[calc(100vh-6rem)] p-6 text-center">
        {percentage >= 80 && <Confetti recycle={false} numberOfPieces={500} />}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-[3rem] bg-[var(--color-brand-white)]/40 dark:bg-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_25px_50px_-12px_rgba(40,107,51,0.15)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] border border-[var(--color-brand-white)]/30 dark:border-white/10 backdrop-blur-2xl p-12 max-w-lg w-full"
        >
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary mb-6 shadow-inner">
            {percentage >= 80 ? <CheckCircle2 className="h-12 w-12" /> : <XCircle className="h-12 w-12" />}
          </div>
          <h2 className="text-4xl font-extrabold text-foreground tracking-tight mb-2">
            {percentage >= 80 ? '¡Excelente!' : 'Sigue practicando'}
          </h2>
          <p className="text-xl text-muted-foreground font-medium mb-8">
            Obtuviste un {percentage}% ({score} de {quizData.questions.length} correctas)
          </p>
          <Button onClick={handleRestart} className="rounded-2xl px-8 py-6 text-lg font-bold shadow-lg w-full mb-4">
            <RotateCcw className="mr-2 h-5 w-5" /> Intentar de nuevo
          </Button>
          <Button onClick={() => setQuizData(null)} variant="outline" className="rounded-2xl px-8 py-6 text-lg font-bold w-full">
            Generar nuevo Quiz
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full w-full max-w-[900px] mx-auto p-6 md:p-10 gap-8 min-h-[calc(100vh-6rem)]">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-3">
          <LayoutDashboard className="h-7 w-7 text-primary" />
          {quizData.title}
        </h2>
        <div className="w-full bg-[var(--color-brand-white)]/40 dark:bg-white/10 h-2 rounded-full overflow-hidden shadow-inner mt-4">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestionIdx) / quizData.questions.length) * 100}%` }}
          />
        </div>
        <p className="text-sm font-semibold text-muted-foreground text-right mt-1">
          Pregunta {currentQuestionIdx + 1} de {quizData.questions.length}
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIdx}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -50, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="flex-1 flex flex-col gap-8"
        >
          {/* Pregunta */}
          <div className="rounded-[2rem] bg-[var(--color-brand-white)]/60 dark:bg-black/20 p-8 md:p-10 shadow-sm border border-[var(--color-brand-white)]/40 dark:border-white/10 backdrop-blur-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
              {question.text}
            </h3>
          </div>

          {/* Opciones */}
          <div className="grid grid-cols-1 gap-4">
            {question.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === question.correctIndex;
              
              let stateClass = "bg-[var(--color-brand-white)]/40 dark:bg-white/5 border-[var(--color-brand-white)]/30 hover:bg-white/80 dark:hover:bg-white/10 text-foreground";
              
              if (isAnswered) {
                if (isCorrect) {
                  stateClass = "bg-emerald-500/20 border-emerald-500/50 text-emerald-700 dark:text-emerald-300 shadow-[inset_0_0_20px_rgba(16,185,129,0.1)]";
                } else if (isSelected && !isCorrect) {
                  stateClass = "bg-red-500/20 border-red-500/50 text-red-700 dark:text-red-300 shadow-[inset_0_0_20px_rgba(239,68,68,0.1)]";
                } else {
                  stateClass = "bg-[var(--color-brand-white)]/20 dark:bg-white/5 opacity-50 border-transparent text-muted-foreground";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isAnswered}
                  className={cn(
                    "relative flex items-center p-5 rounded-2xl border transition-all duration-300 text-left font-medium text-lg",
                    stateClass,
                    !isAnswered && "hover:shadow-md hover:-translate-y-0.5",
                    isSelected && !isAnswered && "ring-2 ring-primary border-primary bg-primary/5"
                  )}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-background border border-border mr-4 shrink-0 font-bold text-sm">
                    {String.fromCharCode(65 + idx)}
                  </div>
                  {option}
                  
                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="absolute right-5 h-6 w-6 text-emerald-500" />
                  )}
                  {isAnswered && isSelected && !isCorrect && (
                    <XCircle className="absolute right-5 h-6 w-6 text-red-500" />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Botón Siguiente */}
      <div className="flex justify-end mt-4">
        {isAnswered && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <Button 
              onClick={handleNext}
              className="rounded-2xl px-8 py-6 text-lg font-bold shadow-lg bg-primary hover:bg-primary/90 hover:scale-105 transition-all"
            >
              {currentQuestionIdx === quizData.questions.length - 1 ? 'Ver Resultados' : 'Siguiente Pregunta'}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
