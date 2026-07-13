'use client'; // Necesitamos use client por framer-motion

import { useEffect, useState } from 'react';
import { FileText, MessageSquare, Flame, TrendingUp } from 'lucide-react';
import { MetricCard } from '@/features/dashboard/components/MetricCard';
import { TopicMastery } from '@/features/dashboard/components/TopicMastery';
import { RecentDocuments } from '@/features/dashboard/components/RecentDocuments';

import { useQuery } from '@tanstack/react-query';
import { getDashboardMetricsAction, DashboardMetrics } from '@/actions/dashboard.actions';

import { motion, Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function DashboardPage() {
  const { data, isLoading, error } = useQuery<DashboardMetrics>({
    queryKey: ['dashboard_metrics'],
    queryFn: () => getDashboardMetricsAction(),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full min-h-[500px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex justify-center items-center h-full min-h-[500px]">
        <p className="text-destructive font-semibold">Error al cargar las métricas. {(error as Error)?.message}</p>
      </div>
    );
  }

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-8 p-6 md:p-10 lg:p-12 w-full max-w-[1600px] mx-auto min-h-full"
    >
      <motion.div variants={itemVariants}>
        <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
          Hola de nuevo <motion.span 
            initial={{ rotate: 0 }}
            animate={{ rotate: [0, 14, -8, 14, -4, 10, 0, 0] }}
            transition={{ duration: 2.5, repeat: 0, delay: 0.5 }}
            className="inline-block origin-bottom-right"
          >👋</motion.span>
        </h2>
        <p className="text-lg text-muted-foreground mt-2 font-medium">
          Aquí está el resumen de tu progreso y documentos recientes.
        </p>
      </motion.div>

      {/* Grid de Métricas (Bento superior) */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Documentos"
          value={data.documents_uploaded}
          description="Subidos en total"
          icon={FileText}
        />
        <MetricCard
          title="Preguntas a la IA"
          value={data.questions_asked}
          description="A través del chat"
          icon={MessageSquare}
        />
        <MetricCard
          title="Racha de estudio"
          value={`${data.study_streak_days} días`}
          description="En los últimos 7 días"
          icon={Flame}
        />
        <MetricCard
          title="Salas Creadas"
          value={data.dominated_topics}
          description="Que tú administras"
          icon={TrendingUp}
        />
      </motion.div>

      {/* Grid Principal Inferior (Bento asimétrico) */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <TopicMastery 
          topics={data.topic_mastery} 
          className="col-span-1 lg:col-span-5 xl:col-span-4 h-full" 
        />
        <RecentDocuments 
          documents={data.recent_documents} 
          className="col-span-1 lg:col-span-7 xl:col-span-8 h-full" 
        />
      </motion.div>
    </motion.div>
  );
}
