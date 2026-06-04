'use client'

import { Suspense, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react'

import { Button } from '@/shared/components/ui/button'
import { AnimatedIcon } from '@/shared/components/ui/animated-icon'

const formItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
}

function VerifyEmailContent() {
  const searchParams = useSearchParams()
  const email = searchParams.get('email') || 'tu correo electrónico'

  const [countdown, setCountdown] = useState(0)
  const [isResending, setIsResending] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    if (countdown <= 0) return
    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1)
    }, 1000)
    return () => clearTimeout(timer)
  }, [countdown])

  const handleResend = useCallback(async () => {
    setIsResending(true)
    // Simular llamada al backend
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsResending(false)
    setShowSuccess(true)
    setCountdown(60)

    // Ocultar mensaje de éxito tras 5 segundos
    setTimeout(() => {
      setShowSuccess(false)
    }, 5000)
  }, [])

  return (
    <div className="flex flex-col items-center text-center">
      {/* Icon Area */}
      <motion.div
        custom={0}
        variants={formItemVariants}
        initial="hidden"
        animate="visible"
        className="mb-6 relative"
      >
        <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center relative z-10">
          <AnimatedIcon animationType="wiggle">
            <Mail size={32} className="text-primary" />
          </AnimatedIcon>
        </div>
        {/* Efecto resplandor */}
        <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full scale-75 -z-0" />
      </motion.div>

      {/* Heading */}
      <motion.div
        custom={1}
        variants={formItemVariants}
        initial="hidden"
        animate="visible"
        className="mb-5"
      >
        <h1 className="text-headline-md-mobile md:text-headline-md text-on-surface mb-2">
          Revisa tu correo
        </h1>
        <p className="text-body-md text-on-surface-variant max-w-sm">
          Hemos enviado un enlace de confirmación a:
        </p>
        <div className="mt-3 inline-block px-3 py-1.5 rounded-xl bg-surface-container-low border border-outline-variant text-body-md font-medium text-primary break-all">
          {email}
        </div>
      </motion.div>

      {/* Instructions */}
      <motion.div
        custom={2}
        variants={formItemVariants}
        initial="hidden"
        animate="visible"
        className="mb-8 text-body-md text-on-surface-variant max-w-sm"
      >
        Haz clic en el enlace del correo para verificar tu cuenta y comenzar a estudiar de forma más
        inteligente. Si no lo encuentras, revisa tu carpeta de correo no deseado o spam.
      </motion.div>

      {/* Action Button */}
      <motion.div
        custom={3}
        variants={formItemVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-xs mb-8"
      >
        <Button
          type="button"
          onClick={handleResend}
          disabled={isResending || countdown > 0}
          className="w-full gap-2.5 h-12"
        >
          {isResending ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              Reenviando...
            </>
          ) : countdown > 0 ? (
            `Reenviar en ${countdown}s`
          ) : (
            'Reenviar correo de confirmación'
          )}
        </Button>

        {/* Notificación de éxito flotante */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="mt-4 p-3 rounded-xl bg-secondary-container text-on-secondary-container border border-outline-variant flex items-center justify-center gap-2 text-label-md"
            >
              <CheckCircle2 size={16} className="text-secondary" />
              <span>¡Enlace de confirmación reenviado!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Back to Login Link */}
      <motion.div
        custom={4}
        variants={formItemVariants}
        initial="hidden"
        animate="visible"
        className="w-full"
      >
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-body-md text-on-surface-variant hover:text-primary font-medium transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Volver a iniciar sesión
        </Link>
      </motion.div>
    </div>
  )
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col items-center justify-center min-h-[300px]">
          <Loader2 className="animate-spin text-primary" size={32} />
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  )
}
