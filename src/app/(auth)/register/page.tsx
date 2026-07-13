'use client'

import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { UserPlus } from 'lucide-react'
import { motion } from 'framer-motion'

import { Input } from '@/shared/components/ui/input'
import { Button } from '@/shared/components/ui/button'
import { PasswordInput } from '@/features/auth/components/password-input'
// import { GoogleButton } from '@/features/auth/components/google-button'
import { DividerText } from '@/features/auth/components/divider-text'
import { AnimatedIcon } from '@/shared/components/ui/animated-icon'
import { registerSchema, type RegisterFormData } from '@/features/auth/schemas/auth.schema'
import { registerAction } from '@/actions/auth.actions'
import { useAuthStore } from '@/store/useAuthStore'
import { useRouter } from 'next/navigation'

const formItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.07,
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
}

export default function RegisterPage() {
  const router = useRouter()
  const setUser = useAuthStore((state) => state.setUser)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  })

  async function onSubmit(data: RegisterFormData) {
    const response = await registerAction(data)
    
    if (response.success && response.user) {
      setUser(response.user)
      router.push('/dashboard')
    } else {
      setError('root', { type: 'manual', message: response.message || 'Error al registrar usuario' })
    }
  }

  return (
    <div className="flex flex-col">
      {/* Mobile logo */}
      <motion.div
        custom={0}
        variants={formItemVariants}
        initial="hidden"
        animate="visible"
        className="lg:hidden mb-8"
      >
        <Link href="/" className="inline-block">
          <span className="text-title-lg text-primary font-bold tracking-tight">StudyAI</span>
        </Link>
      </motion.div>

      {/* Heading */}
      <motion.div
        custom={0}
        variants={formItemVariants}
        initial="hidden"
        animate="visible"
        className="mb-5"
      >
        <h1 className="text-headline-md-mobile md:text-headline-md text-on-surface mb-2">
          Crea tu cuenta
        </h1>
        <p className="text-body-md text-on-surface-variant">
          Empieza a estudiar de forma más inteligente
        </p>
      </motion.div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
        {errors.root && (
          <motion.div custom={0.5} variants={formItemVariants} initial="hidden" animate="visible">
            <p className="text-error bg-error/10 p-3 rounded-md text-sm text-center">
              {errors.root.message}
            </p>
          </motion.div>
        )}
        <motion.div custom={1} variants={formItemVariants} initial="hidden" animate="visible">
          <Input
            label="Nombre completo"
            type="text"
            placeholder="Tu nombre"
            autoComplete="name"
            error={errors.name?.message}
            {...register('name')}
          />
        </motion.div>

        <motion.div custom={2} variants={formItemVariants} initial="hidden" animate="visible">
          <Input
            label="Email"
            type="email"
            placeholder="tu@email.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />
        </motion.div>

        <motion.div custom={3} variants={formItemVariants} initial="hidden" animate="visible">
          <PasswordInput
            label="Contraseña"
            placeholder="Mínimo 8 caracteres"
            autoComplete="new-password"
            error={errors.password?.message}
            {...register('password')}
          />
        </motion.div>

        <motion.div custom={4} variants={formItemVariants} initial="hidden" animate="visible">
          <PasswordInput
            label="Confirmar contraseña"
            placeholder="Repite tu contraseña"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />
        </motion.div>

        {/* Terms checkbox */}
        <motion.div custom={5} variants={formItemVariants} initial="hidden" animate="visible">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="acceptTerms"
              className="mt-1 h-4 w-4 rounded border-outline-variant text-primary accent-primary focus:ring-primary/40 cursor-pointer"
              {...register('acceptTerms')}
              aria-describedby={errors.acceptTerms ? 'terms-error' : undefined}
            />
            <label
              htmlFor="acceptTerms"
              className="text-body-md text-on-surface-variant cursor-pointer leading-snug select-none"
            >
              Acepto los <span className="text-primary font-medium">términos y condiciones</span> y
              la <span className="text-primary font-medium">política de privacidad</span>
            </label>
          </div>
          {errors.acceptTerms && (
            <p id="terms-error" className="text-label-sm text-error mt-1.5" role="alert">
              {errors.acceptTerms.message}
            </p>
          )}
        </motion.div>

        <motion.div custom={6} variants={formItemVariants} initial="hidden" animate="visible">
          <Button type="submit" disabled={isSubmitting} className="w-full gap-3 h-12 group">
            <AnimatedIcon animationType="bounce">
              <UserPlus size={18} />
            </AnimatedIcon>
            {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
          </Button>
        </motion.div>

        {/* <motion.div custom={7} variants={formItemVariants} initial="hidden" animate="visible">
          <DividerText />
        </motion.div>

        <motion.div custom={8} variants={formItemVariants} initial="hidden" animate="visible">
          <GoogleButton />
        </motion.div> */}
      </form>

      {/* Footer link */}
      <motion.p
        custom={9}
        variants={formItemVariants}
        initial="hidden"
        animate="visible"
        className="text-body-md text-on-surface-variant text-center mt-6"
      >
        ¿Ya tienes cuenta?{' '}
        <Link
          href="/login"
          className="text-primary font-medium hover:underline underline-offset-4 transition-colors"
        >
          Inicia sesión
        </Link>
      </motion.p>
    </div>
  )
}
