'use client'

import { Button } from '@/shared/components/ui/button'
import { UploadCloud } from 'lucide-react'
import { AnimatedIcon } from '@/shared/components/ui/animated-icon'
import { motion } from 'framer-motion'

export function CTASection() {
  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        viewport={{ once: true, margin: '-80px' }}
        className="bg-surface-container-high rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden"
      >
        {/* Dot pattern de fondo */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#286b33 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          viewport={{ once: true }}
          className="text-display-lg-mobile md:text-headline-md mb-8 max-w-2xl mx-auto relative z-10"
        >
          ¿Listo para transformar tu forma de estudiar?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
          viewport={{ once: true }}
          className="text-body-lg text-on-surface-variant mb-12 max-w-xl mx-auto relative z-10"
        >
          Sé de los primeros en descubrir una nueva forma de estudiar. Acceso gratuito durante el
          periodo beta.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-4 justify-center relative z-10"
        >
          <Button size="lg" className="gap-3 group">
            <AnimatedIcon animationType="bounce">
              <UploadCloud size={20} />
            </AnimatedIcon>
            Comenzar a estudiar
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}
