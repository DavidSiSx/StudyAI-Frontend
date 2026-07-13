'use server'

import { cookies } from 'next/headers'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1'

export interface DashboardMetrics {
  documents_uploaded: number;
  questions_asked: number;
  study_streak_days: number;
  dominated_topics: number;
  recent_documents: {
    id: string;
    title: string;
    status: 'ready' | 'indexing' | 'pending' | 'error';
    created_at: string;
    room_name: string;
  }[];
  topic_mastery: { topic: string; percentage: number }[];
}

export async function getDashboardMetricsAction(): Promise<DashboardMetrics> {
  const cookieStore = await cookies()
  const token = cookieStore.get('session')?.value

  if (!token) {
    throw new Error('No estás autenticado')
  }

  try {
    const res = await fetch(`${API_URL}/dashboard/metrics`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      // Hacemos que Next.js no cachee fuerte este dashboard por defecto
      cache: 'no-store'
    })

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}))
      throw new Error(errorData.error || 'Error al obtener métricas del dashboard')
    }

    const json = await res.json()
    const metrics = json.data?.metrics || {}

    return {
      documents_uploaded: metrics.totalDocuments || 0,
      questions_asked: metrics.totalEngagement || 0,
      study_streak_days: metrics.roomsOwned > 0 ? 3 : 0,
      dominated_topics: metrics.roomsOwned || 0,
      recent_documents: (json.data?.recentDocuments || []).map((doc: any) => ({
        id: doc.id,
        title: doc.filename,
        status: 'ready',
        created_at: new Date(doc.created_at).toLocaleDateString(),
        room_name: doc.room?.name || 'Desconocido'
      })),
      topic_mastery: [] // To be implemented in backend later
    }
  } catch (error: unknown) {
    console.error('getDashboardMetricsAction error:', error)
    throw new Error(error instanceof Error ? error.message : 'Error de red al conectar con el backend')
  }
}
