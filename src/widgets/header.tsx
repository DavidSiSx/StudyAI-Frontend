import Link from 'next/link'
import { buttonVariants } from '@/shared/components/ui/button'

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-primary font-bold text-title-lg">StudyAI</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-label-md text-on-surface-variant">
          <Link href="#features" className="hover:text-primary transition-colors">
            Funcionalidades
          </Link>
          <Link href="#explore" className="hover:text-primary transition-colors">
            Explorar
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="hidden sm:block text-label-md text-primary font-medium hover:underline"
          >
            Iniciar Sesión
          </Link>
          <Link href="/register" className={buttonVariants()}>
            Comenzar a estudiar
          </Link>
        </div>
      </div>
    </header>
  )
}
