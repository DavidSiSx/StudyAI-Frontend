import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Rutas que no requieren autenticación y si estás autenticado no deberías ver (ej. login)
const publicPaths = ['/login', '/register', '/']

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Revisar si existe la cookie segura (creada por Server Actions)
  const sessionToken = request.cookies.get('session')?.value

  const isPublicPath = publicPaths.includes(pathname) || pathname.startsWith('/_next')

  // Si no está autenticado y trata de ir a un path protegido, mandar a login
  if (!sessionToken && !isPublicPath) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Si está autenticado y va a login/register, mandar a dashboard
  if (sessionToken && (pathname === '/login' || pathname === '/register')) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
}
