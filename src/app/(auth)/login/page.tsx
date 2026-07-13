'use client'

import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { LogIn } from 'lucide-react'
import { motion } from 'framer-motion'

import { Input } from '@/shared/components/ui/input'
import { Button } from '@/shared/components/ui/button'
import { PasswordInput } from '@/features/auth/components/password-input'
// import { GoogleButton } from '@/features/auth/components/google-button'
import { DividerText } from '@/features/auth/components/divider-text'
import { AnimatedIcon } from '@/shared/components/ui/animated-icon'
import { loginSchema, type LoginFormData } from '@/features/auth/schemas/auth.schema'
import { loginAction } from '@/actions/auth.actions'
import { useAuthStore } from '@/store/useAuthStore'
import { useRouter } from 'next/navigation'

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

export default function LoginPage() {
  const router = useRouter()
  const setUser = useAuthStore((state) => state.setUser)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  async function onSubmit(data: LoginFormData) {
    const response = await loginAction(data)
    
    if (response.success && response.user) {
      setUser(response.user)
      router.push('/dashboard')
    } else {
      setError('root', { type: 'manual', message: response.message || 'Error al iniciar sesión' })
    }
  }

  return (
    <div className="flex flex-col">
      {/* Mobile logo (visible only on small screens where image panel is hidden) */}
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
          Bienvenido de vuelta
        </h1>
        <p className="text-body-md text-on-surface-variant">
          Ingresa tus datos para continuar estudiando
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
            label="Email"
            type="email"
            placeholder="tu@email.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />
        </motion.div>

        <motion.div custom={2} variants={formItemVariants} initial="hidden" animate="visible">
          <PasswordInput
            label="Contraseña"
            placeholder="Mínimo 8 caracteres"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register('password')}
          />
        </motion.div>

        <motion.div custom={3} variants={formItemVariants} initial="hidden" animate="visible">
          <Button type="submit" disabled={isSubmitting} className="w-full gap-3 h-12 group">
            <AnimatedIcon animationType="bounce">
              <LogIn size={18} />
            </AnimatedIcon>
            {isSubmitting ? 'Ingresando...' : 'Iniciar sesión'}
          </Button>
        </motion.div>

        {/* <motion.div custom={4} variants={formItemVariants} initial="hidden" animate="visible">
          <DividerText />
        </motion.div>

        <motion.div custom={5} variants={formItemVariants} initial="hidden" animate="visible">
          <GoogleButton />
        </motion.div> */}
      </form>

      {/* Footer link */}
      <motion.p
        custom={6}
        variants={formItemVariants}
        initial="hidden"
        animate="visible"
        className="text-body-md text-on-surface-variant text-center mt-6"
      >
        ¿No tienes cuenta?{' '}
        <Link
          href="/register"
          className="text-primary font-medium hover:underline underline-offset-4 transition-colors"
        >
          Regístrate
        </Link>
      </motion.p>
    </div>
  )
}
