import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/shared/lib/utils'

const buttonVariants = cva(
  // Base classes: Siempre se aplican (flex, centrado, bordes, transiciones y estados disabled)
  'inline-flex items-center justify-center rounded-xl font-label-md text-label-md transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-[var(--color-brand-white)] organic-shadow hover:opacity-90 hover:scale-[0.98]',
        outline: 'border border-outline text-on-surface hover:opacity-90 hover:scale-[0.98]',
        ghost: 'hover:bg-surface-container text-primary hover:opacity-90 hover:scale-[0.98]',
        navLink: 'text-on-surface-variant hover:text-primary rounded-none font-bold hover:opacity-90 hover:scale-[0.98]',
      },
      size: {
        default: 'px-6 py-2.5', // Estándar (Ej: "Comenzar a estudiar" navbar)
        sm: 'px-4 py-2', // Pequeño (Ej: "Iniciar Sesión")
        lg: 'px-8 py-4 text-body-lg font-bold rounded-2xl', // Gigante (Ej: CTA del Hero)
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
