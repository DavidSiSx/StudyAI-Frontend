import type { Metadata } from 'next'
import { AuthImagePanel } from '@/features/auth/components/auth-image-panel'

export const metadata: Metadata = {
  title: 'StudyAI — Acceso',
  description: 'Inicia sesión o crea tu cuenta para estudiar con IA.',
}

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="flex min-h-[100dvh]">
      {/* Left panel: lifestyle image (hidden on mobile) */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <AuthImagePanel />
      </div>

      {/* Right panel: form content */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-background overflow-y-auto [scrollbar-gutter:stable]">
        <div className="w-full max-w-md px-6 py-8 lg:px-10 lg:py-10">{children}</div>
      </div>
    </div>
  )
}
