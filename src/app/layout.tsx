import type { Metadata } from 'next'
import { Inter, Literata, Geist } from 'next/font/google'
import './globals.css'
import { cn } from '@/shared/lib/utils'
import { Providers } from './providers'

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' })

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const literata = Literata({
  variable: '--font-literata',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'StudyAI - Estudia con tu IA',
  description: 'Sube tus documentos y deja que la IA te ayude a aprender más rápido.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={cn('antialiased', inter.variable, literata.variable, 'font-sans', geist.variable)}
    >
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col font-body-md text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
