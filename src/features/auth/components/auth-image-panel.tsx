import Image from 'next/image'
import Link from 'next/link'

interface AuthImagePanelProps {
  tagline?: string
}

export function AuthImagePanel({
  tagline = 'Tu compañero de estudio impulsado por IA',
}: AuthImagePanelProps) {
  return (
    <div className="hidden lg:flex relative w-full h-full overflow-hidden bg-on-surface">
      {/* Lifestyle photograph */}
      <Image
        src="/images/auth-lifestyle.png"
        alt="Estudiante usando StudyAI en un escritorio moderno"
        fill
        priority
        sizes="50vw"
        className="object-cover opacity-80"
      />

      {/* Gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-black)]/90 via-[var(--color-brand-black)]/30 to-transparent" />

      {/* Brand content at bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-10 z-10">
        <Link href="/" className="inline-block mb-6">
          <span className="text-title-lg text-[var(--color-brand-white)] font-bold tracking-tight">
            StudyAI
          </span>
        </Link>
        <p className="text-body-lg text-[var(--color-brand-white)]/80 max-w-sm leading-relaxed">
          {tagline}
        </p>
      </div>

      {/* Subtle dot pattern overlay for texture */}
      <div className="absolute inset-0 bg-dot-pattern opacity-[0.03] pointer-events-none" />
    </div>
  )
}
