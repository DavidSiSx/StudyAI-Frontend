'use server'

import { cookies } from 'next/headers'
import type { LoginFormData, RegisterFormData } from '@/features/auth/schemas/auth.schema'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1'

export type AuthResponse = {
  success: boolean
  message?: string
  user?: {
    id: string
    name: string
    email: string
  }
}

export async function loginAction(data: LoginFormData): Promise<AuthResponse> {
  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    const result = await res.json()

    if (!res.ok) {
      return { success: false, message: result.error || 'Error al iniciar sesión' }
    }

    // Set secure cookie
    const cookieStore = await cookies()
    cookieStore.set('session', result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    })

    return {
      success: true,
      user: result.user,
    }
  } catch (error) {
    console.error('Login error:', error)
    return { success: false, message: 'Error de red. Intenta nuevamente.' }
  }
}

export async function registerAction(data: RegisterFormData): Promise<AuthResponse> {
  try {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        password: data.password,
      }),
    })

    const result = await res.json()

    if (!res.ok) {
      return { success: false, message: result.error || 'Error al registrar usuario' }
    }

    // Set secure cookie
    const cookieStore = await cookies()
    cookieStore.set('session', result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    })

    return {
      success: true,
      user: result.user,
    }
  } catch (error) {
    console.error('Register error:', error)
    return { success: false, message: 'Error de red. Intenta nuevamente.' }
  }
}

export async function logoutAction() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
}
