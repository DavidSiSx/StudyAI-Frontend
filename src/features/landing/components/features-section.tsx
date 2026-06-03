'use client'

import { MessageCircleQuestion, TrendingUp, BookOpen, Sparkles } from 'lucide-react'
import { AnimatedIcon } from '@/shared/components/ui/animated-icon'
import { motion } from 'framer-motion'

const features = [
  {
    title: 'Cuestionarios Automáticos',
    description:
      'La IA lee tus apuntes y genera un quiz interactivo para evaluar tu conocimiento antes del examen.',
    icon: MessageCircleQuestion,
    animation: 'bounce' as const,
  },
  {
    title: 'Estadísticas de Progreso',
    description:
      'Visualiza qué temas dominas y cuáles necesitan un repaso adicional con nuestro panel de métricas.',
    icon: TrendingUp,
    animation: 'wiggle' as const,
  },
  {
    title: 'Librería Inteligente',
    description:
      'Todos tus PDFs organizados y categorizados automáticamente por materia y relevancia.',
    icon: BookOpen,
    animation: 'pulse' as const,
  },
  {
    title: 'Resúmenes Dinámicos',
    description:
      'Destila textos de 50 páginas en resúmenes clave de 5 páginas sin perder los conceptos esenciales.',
    icon: Sparkles,
    animation: 'spin' as const,
  },
]

/**
 * Variantes de animación para el contenedor de la grid.
 * Orquesta la aparición escalonada de cada card hija (staggerChildren).
 */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

/**
 * Variantes de animación para cada card individual.
 * Entrada: desde abajo (y: 40) con opacidad 0.
 * Se activa sólo una vez al entrar al viewport.
 */
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut' as const,
    },
  },
}

export function FeaturesSection() {
  return (
    <section className="bg-surface-container-lowest py-24" id="features">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        {/* Header con animación de entrada */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-60px' }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <h2 className="text-display-lg text-on-surface mb-4">
            Aprende <span className="text-secondary italic">mejor</span>, no más tiempo
          </h2>
          <p className="text-body-lg text-on-surface-variant">
            Herramientas diseñadas con LLMs de última generación para procesar documentos académicos
            y estructurar sesiones de estudio efectivas.
          </p>
        </motion.div>

        {/* Grid de cards con stagger progresivo */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="bg-surface rounded-2xl p-6 border border-outline-variant transition-all duration-300 organic-shadow group
                         hover:border-primary/30 hover:shadow-[0_20px_50px_-12px_rgba(40,107,51,0.15)]"
            >
              {/* Contenedor del ícono con glow sutil en hover */}
              <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center mb-6 transition-shadow duration-300 group-hover:shadow-[0_0_20px_rgba(40,107,51,0.25)]">
                <AnimatedIcon animationType={feature.animation}>
                  <feature.icon size={24} />
                </AnimatedIcon>
              </div>
              <h3 className="text-title-lg text-on-surface mb-2">{feature.title}</h3>
              <p className="text-body-md text-on-surface-variant">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
