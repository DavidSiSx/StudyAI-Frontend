'use client'

import * as React from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Input, type InputProps } from '@/shared/components/ui/input'
import { motion, AnimatePresence } from 'framer-motion'

type PasswordInputProps = Omit<InputProps, 'type' | 'endAdornment'>

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  (props, ref) => {
    const [visible, setVisible] = React.useState(false)

    const toggleVisibility = React.useCallback(() => {
      setVisible((prev) => !prev)
    }, [])

    return (
      <Input
        {...props}
        ref={ref}
        type={visible ? 'text' : 'password'}
        endAdornment={
          <button
            type="button"
            onClick={toggleVisibility}
            className="p-1 rounded-lg text-on-surface-variant hover:text-primary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            tabIndex={-1}
          >
            <AnimatePresence mode="wait" initial={false}>
              {visible ? (
                <motion.span
                  key="eye-off"
                  initial={{ opacity: 0, scale: 0.8, rotate: -90 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.8, rotate: 90 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="inline-flex"
                >
                  <EyeOff size={18} />
                </motion.span>
              ) : (
                <motion.span
                  key="eye"
                  initial={{ opacity: 0, scale: 0.8, rotate: -90 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.8, rotate: 90 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="inline-flex"
                >
                  <Eye size={18} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        }
      />
    )
  }
)
PasswordInput.displayName = 'PasswordInput'

export { PasswordInput }
