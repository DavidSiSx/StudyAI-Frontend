'use client'

import Image from 'next/image'
import { Button } from '@/shared/components/ui/button'
import { UploadCloud, PlayCircle, Sparkles, BrainCircuit } from 'lucide-react'
import { Grainient } from '@/shared/components/ui/grainient'
import { AnimatedIcon } from '@/shared/components/ui/animated-icon'
import { motion } from 'framer-motion'

export function HeroSection() {
  return (
    <div className="relative pt-40 pb-48 md:pt-48 md:pb-64 w-full min-h-screen">
      {/* Fondo Grainient */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <Grainient
          color1="#e8f3ec" /* Verde clarito muy sutil */
          color2="#a1d7b1" /* Verde intermedio de marca */
          color3="#478e58" /* Verde oscuro de contraste */
          timeSpeed={0.15} /* Un poco más lento para ser sutil */
          blendSoftness={0.2}
          contrast={1.1}
        />
      </div>

      <section className="relative overflow-hidden px-margin-mobile md:px-margin-desktop flex flex-col items-center text-center z-10">
        {/* Contenido Textual con Animaciones de Entrada */}
        <div className="max-w-4xl mx-auto flex flex-col items-center z-10 relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface/60 backdrop-blur-md border border-[#e2e8e4] mb-8 organic-shadow"
          >
            <span className="text-primary font-bold">Próximamente</span>
            <span className="text-label-md text-on-surface-variant">
              Resúmenes generados con IA de última generación
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="text-display-lg-mobile md:text-display-lg text-on-surface mb-6"
          >
            Domina tus estudios con el poder de la{' '}
            <span className="text-primary relative inline-block">
              Inteligencia Artificial
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
                className="absolute -bottom-2 left-0 h-3 bg-primary/20 -z-10 rounded-full"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="text-body-lg text-on-surface-variant max-w-2xl mb-12"
          >
            Sube tus PDFs, genera cuestionarios automáticos y chatea con tus documentos. Diseñado
            para que obtengas mejores resultados en menos tiempo.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto"
          >
            <Button
              size="lg"
              className="gap-3 shadow-lg shadow-primary/20 hover:shadow-primary/40 rounded-2xl text-label-md px-8 py-6 group"
            >
              <AnimatedIcon animationType="bounce">
                <UploadCloud size={24} />
              </AnimatedIcon>
              Subir mi primer PDF
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="gap-3 bg-[var(--color-brand-white)]/40 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] border-[var(--color-outline-variant)] hover:bg-[var(--color-brand-white)]/80 rounded-2xl text-label-md px-8 py-6 text-on-surface group"
            >
              <AnimatedIcon animationType="pulse">
                <PlayCircle size={24} className="text-primary" />
              </AnimatedIcon>
              Ver Demo Interactiva
            </Button>
          </motion.div>
        </div>

        {/* Bento Grid Preview Minimalista y Sofisticado */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full max-w-container-max mx-auto relative z-10 mt-28"
        >
          {/* Card Principal: Mockup */}
          <div className="md:col-span-8 h-[420px] bg-[var(--color-brand-white)]/40 backdrop-blur-xl rounded-[2rem] border border-[var(--color-brand-white)]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_20px_60px_-15px_rgba(40,107,51,0.15)] relative group">
            <Image
              alt="Chat UI Preview"
              fill
              priority={true}
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover group-hover:scale-105 transition-transform duration-[1.5s] ease-out opacity-95"
              src="/images/hero-chat-preview.webp"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-white)]/90 via-transparent to-transparent flex items-end p-8">
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-[var(--color-brand-white)]/80 backdrop-blur-md p-6 rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-[var(--color-brand-white)]/40 w-full max-w-md group"
              >
                <p className="text-label-md text-primary flex items-center gap-2 mb-2">
                  <AnimatedIcon animationType="pulse">
                    <Sparkles size={16} />
                  </AnimatedIcon>
                  StudyAI Assistant
                </p>
                <p className="text-body-md text-on-surface-variant">
                  ¿Qué tal un quiz de 5 preguntas sobre la mitosis celular para reforzar lo
                  aprendido?
                </p>
              </motion.div>
            </div>
          </div>

          {/* Cards Secundarias */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="h-[200px] bg-gradient-to-br from-[#ebf4ed] to-[var(--color-secondary-container)] rounded-[2rem] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_15px_35px_-15px_rgba(40,107,51,0.1)] border border-[var(--color-brand-white)]/40 relative overflow-hidden flex flex-col justify-center"
            >
              <p className="text-display-lg text-primary mb-2">PDF → Quiz</p>
              <p className="text-body-md text-on-surface-variant">
                De documento a cuestionario interactivo en segundos.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="h-[196px] bg-[var(--color-brand-white)]/60 backdrop-blur-md rounded-[2rem] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_15px_35px_-15px_rgba(40,107,51,0.1)] border border-[var(--color-brand-white)]/30 flex items-center justify-center relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              <div className="text-center relative z-10">
                <div className="w-20 h-20 bg-primary text-[var(--color-brand-white)] rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_10px_20px_-5px_rgba(40,107,51,0.4)] group-hover:rotate-12 transition-transform duration-500">
                  <AnimatedIcon animationType="wiggle">
                    <BrainCircuit size={36} />
                  </AnimatedIcon>
                </div>
                <p className="text-title-lg text-on-surface">Aprendizaje Activo</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Difuminado progresivo inferior para mezclar con la siguiente sección */}
      <div className="absolute bottom-0 left-0 w-full h-40 md:h-56 bg-gradient-to-t from-background via-background/80 to-transparent z-20 pointer-events-none" />
    </div>
  )
}
