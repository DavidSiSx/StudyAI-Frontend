'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { MessageSquare, History, Settings } from 'lucide-react'
import { AnimatedIcon } from '@/shared/components/ui/animated-icon'
import { motion, useInView } from 'framer-motion'

/**
 * Datos para cada pestaña del panel de control.
 * Cada tab tiene: id, label, icono, tipo de animación,
 * descripción contextual y la imagen de preview.
 */
const tabs = [
  {
    id: 'chats',
    label: 'Mis Chats',
    icon: MessageSquare,
    animation: 'bounce' as const,
    description:
      'Chatea directamente con tus documentos. Haz preguntas y obtén explicaciones claras sobre cualquier tema.',
    previewImage: '/images/dashboard-chats.webp',
  },
  {
    id: 'quizzes',
    label: 'Historial de Quizzes',
    icon: History,
    animation: 'spin' as const,
    description:
      'Consulta tus cuestionarios completados y observa cómo avanzas. Encuentra qué temas reforzar.',
    previewImage: '/images/dashboard-quizzes.webp',
  },
  {
    id: 'config',
    label: 'Configuración',
    icon: Settings,
    animation: 'wiggle' as const,
    description:
      'Personaliza tu experiencia: idioma del modelo, nivel de dificultad de quizzes y preferencias de resúmenes.',
    previewImage: '/images/dashboard-config.webp',
  },
]

/** Intervalo de auto-rotación en milisegundos */
const AUTO_ROTATE_INTERVAL = 5000

export function DashboardPreviewSection() {
  const [activeTab, setActiveTab] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: false, margin: '-100px' })

  /**
   * Auto-rotación de tabs.
   * Se pausa cuando el usuario interactúa (hover o clic)
   * y se reanuda al dejar de interactuar.
   */
  useEffect(() => {
    if (isPaused || !isInView) return

    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % tabs.length)
    }, AUTO_ROTATE_INTERVAL)

    return () => clearInterval(interval)
  }, [isPaused, isInView])

  const handleTabClick = (index: number) => {
    setActiveTab(index)
    setIsPaused(true)
    // Reanudar auto-rotación después de 8 segundos de inactividad
    setTimeout(() => setIsPaused(false), 8000)
  }

  const currentTab = tabs[activeTab]

  return (
    <section
      ref={sectionRef}
      className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto overflow-hidden bg-surface"
      id="dashboard"
    >
      <div className="flex flex-col md:flex-row gap-16 items-center">
        {/* Panel Lateral: Título + Tabs funcionales */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-80px' }}
          className="w-full md:w-1/3 flex flex-col gap-8"
        >
          <div>
            <h2 className="text-headline-md text-on-surface mb-4">Panel de control intuitivo</h2>
            <p className="text-body-lg text-on-surface-variant">
              Organiza tus materias y documentos desde un solo lugar. Diseñado para que todo esté
              siempre a la mano.
            </p>
          </div>

          {/* Lista de tabs con estado activo y hover */}
          <div
            className="bg-surface-container-low rounded-2xl p-4 border border-outline-variant organic-shadow hidden md:block"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <ul className="flex flex-col gap-2">
              {tabs.map((tab, index) => {
                const isActive = index === activeTab
                return (
                  <li
                    key={tab.id}
                    onClick={() => handleTabClick(index)}
                    className={`
                      flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-300 group relative
                      ${
                        isActive
                          ? 'text-primary font-bold bg-primary/10'
                          : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                      }
                    `}
                  >
                    {/* Barra indicadora lateral animada */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTabIndicator"
                        className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-primary"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                    <AnimatedIcon animationType={tab.animation}>
                      <tab.icon size={20} />
                    </AnimatedIcon>
                    <span className="text-label-md">{tab.label}</span>

                    {/* Barra de progreso auto-rotate (solo en tab activo) */}
                    {isActive && !isPaused && (
                      <motion.div
                        className="absolute bottom-0 left-3 right-3 h-[2px] bg-primary/30 rounded-full origin-left"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: AUTO_ROTATE_INTERVAL / 1000, ease: 'linear' }}
                        key={`progress-${activeTab}`}
                      />
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Descripción contextual que cambia con cada tab */}
          <motion.div
            key={currentTab.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="hidden md:flex items-start gap-3 p-4 bg-primary/5 rounded-xl border border-primary/10"
          >
            <div className="mt-0.5 shrink-0">
              <currentTab.icon size={16} className="text-primary" />
            </div>
            <p className="text-body-md text-on-surface-variant">{currentTab.description}</p>
          </motion.div>
        </motion.div>

        {/* Preview Principal: Imagen que cambia con el tab activo */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          viewport={{ once: true, margin: '-80px' }}
          className="w-full md:w-2/3"
        >
          <div className="bg-surface-container-lowest rounded-3xl border border-outline-variant p-2 organic-shadow relative">
            {/* Browser Header Mock */}
            <div className="flex items-center gap-2 mb-4 px-4 pt-2">
              <div className="w-3 h-3 rounded-full bg-error/80"></div>
              <div className="w-3 h-3 rounded-full bg-[#fbbc04]/80"></div>
              <div className="w-3 h-3 rounded-full bg-primary/80"></div>
            </div>

            <div className="bg-surface-container rounded-2xl h-[400px] flex items-center justify-center overflow-hidden relative">
              <div className="absolute inset-0 bg-primary/5 blur-[80px] -z-10"></div>

              {/* Imagen animada con transición al cambiar de tab */}
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="w-full h-full relative"
              >
                <Image
                  src={currentTab.previewImage}
                  alt={`${currentTab.label} - Dashboard Preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover rounded-xl shadow-lg border border-outline/30"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
