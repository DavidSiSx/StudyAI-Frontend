import { cn } from '@/shared/lib/utils'

interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** El nombre del Material Symbol (ej. 'upload_file', 'quiz') */
  name: string
}

/**
 * Componente Icon
 * Encapsula Google Material Symbols para no tener que escribir
 * la clase 'material-symbols-outlined' cada vez.
 * Usamos aria-hidden="true" para que los lectores de pantalla lo ignoren y no lean "quiz".
 */
export function Icon({ name, className, ...props }: IconProps) {
  return (
    <span className={cn('material-symbols-outlined', className)} aria-hidden="true" {...props}>
      {name}
    </span>
  )
}
