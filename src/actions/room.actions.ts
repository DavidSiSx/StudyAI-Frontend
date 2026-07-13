'use server'

import { revalidatePath, revalidateTag } from 'next/cache';
import { cookies } from 'next/headers'
import { DocumentType } from '@/features/documents/components/DocumentCard'
import { supabaseServer } from '@/shared/lib/supabase-server'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1'

/** Genera una Signed URL temporal (24h) para un archivo en el bucket privado 'documents'. */
async function getSignedUrl(storagePath: string): Promise<string | undefined> {
  const { data, error } = await supabaseServer.storage
    .from('documents')
    .createSignedUrl(storagePath, 60 * 60 * 24) // 24 horas

  if (error) {
    console.error('Error generando signed URL:', error.message)
    return undefined
  }

  return data.signedUrl
}

function getAuthHeaders(token?: string) {
  return {
    'Authorization': `Bearer ${token}`
  }
}

export interface Room {
  id: string;
  name: string;
  description: string;
  ownerId: string;
  membersCount: number;
  documentsCount: number;
  createdAt: string;
}

export async function getMyRoomsAction(): Promise<Room[]> {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('session')?.value

    const res = await fetch(`${API_URL}/rooms`, {
      headers: {
        ...getAuthHeaders(token),
        'Content-Type': 'application/json'
      },
      cache: 'no-store'
    })

    if (!res.ok) {
      throw new Error('Error al obtener salas')
    }

    const data = await res.json()
    return data.rooms.map((r: Record<string, unknown>) => ({
      id: r.id as string,
      name: r.name,
      description: r.description,
      ownerId: r.owner_id,
      membersCount: (r._count as Record<string, number>)?.members || 1,
      documentsCount: (r._count as Record<string, number>)?.documents || 0,
      createdAt: new Date((r.createdAt || r.created_at) as string).toLocaleDateString()
    }))
  } catch (error) {
    console.error('getMyRoomsAction error:', error)
    throw new Error('Error al cargar salas')
  }
}

export async function createRoomAction(name: string, description: string): Promise<Room> {
  const cookieStore = await cookies()
  const token = cookieStore.get('session')?.value

  const res = await fetch(`${API_URL}/rooms`, {
    method: 'POST',
    headers: {
      ...getAuthHeaders(token),
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, description })
  })

  const data = await res.json()
  if (!res.ok) {
    throw new Error(data.error || 'Error al crear sala')
  }

  return {
    id: data.room.id,
    name: data.room.name,
    description: data.room.description,
    ownerId: data.room.owner_id,
    membersCount: 1,
    documentsCount: 0,
    createdAt: new Date(data.room.created_at).toLocaleDateString()
  }
}

export async function getRoomDetailsAction(roomId: string) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('session')?.value

    const res = await fetch(`${API_URL}/rooms/${roomId}`, {
      headers: {
        ...getAuthHeaders(token),
        'Content-Type': 'application/json'
      },
      cache: 'no-store'
    })

    if (!res.ok) {
      throw new Error('Error al obtener detalles de sala')
    }

    const data = await res.json()
    const room = data.room as Record<string, unknown>
    const rawDocs = (room.documents as unknown[]) || []

    const documents = await Promise.all(
      rawDocs.map(async (doc: unknown) => {
        const d = doc as Record<string, unknown>
        return {
          id: d.id as string,
          title: d.filename as string,
          status: String(d.status).toLowerCase() as DocumentType['status'],
          created_at: new Date(d.created_at as string).toLocaleDateString(),
          uploader_name: (d.uploader as { name?: string })?.name || 'Desconocido',
          size_bytes: 0,
          page_count: 0,
          file_url: d.storage_path
            ? await getSignedUrl(d.storage_path as string)
            : undefined
        }
      })
    )
    const rawMembers = (room.members as unknown[]) || []

    return {
      room: {
        id: room.id as string,
        name: room.name as string,
        description: room.description as string,
        members: rawMembers
      },
      documents
    }
  } catch (error) {
    console.error('getRoomDetailsAction error:', error)
    throw new Error('Error al cargar detalles de la sala')
  }
}

export async function fetchRoomDocumentsAction(roomId: string): Promise<DocumentType[]> {
  const details = await getRoomDetailsAction(roomId).catch(() => ({ documents: [] }))
  return details.documents
}

export async function uploadDocumentAction(roomId: string, formData: FormData): Promise<DocumentType> {
  const cookieStore = await cookies()
  const token = cookieStore.get('session')?.value

  const res = await fetch(`${API_URL}/rooms/${roomId}/documents`, {
    method: 'POST',
    headers: {
      ...getAuthHeaders(token),
    },
    body: formData,
  })

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.error || 'Error al subir documento')
  }

  const doc = data.document
  return {
    id: doc.id,
    title: doc.filename,
    status: String(doc.status).toLowerCase() as DocumentType['status'],
    created_at: new Date(doc.created_at).toLocaleDateString(),
    size_bytes: 0,
    file_url: doc.storage_path
      ? await getSignedUrl(doc.storage_path)
      : undefined,
  }
}

export async function fetchDocumentStatusAction(roomId: string, documentId: string): Promise<DocumentType> {
  const cookieStore = await cookies()
  const token = cookieStore.get('session')?.value

  const res = await fetch(`${API_URL}/rooms/${roomId}/documents/${documentId}`, {
    headers: {
      ...getAuthHeaders(token),
      'Content-Type': 'application/json'
    }
  })

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.error || 'Error al obtener estado del documento')
  }

  const doc = data.document
  return {
    id: doc.id,
    title: doc.filename || doc.title,
    status: String(doc.status).toLowerCase() as DocumentType['status'],
    created_at: new Date(doc.created_at).toLocaleDateString(),
    file_url: doc.storage_path
      ? await getSignedUrl(doc.storage_path)
      : undefined,
  }
}

export async function deleteDocumentAction(roomId: string, documentId: string) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('session')?.value

    const res = await fetch(`${API_URL}/rooms/${roomId}/documents/${documentId}`, {
      method: 'DELETE',
      headers: getAuthHeaders(token)
    })

    if (!res.ok) {
      throw new Error('Error al eliminar documento')
    }

    revalidatePath(`/rooms/${roomId}`)
    return await res.json()
  } catch (error) {
    console.error('deleteDocumentAction error:', error)
    throw error
  }
}

export async function addRoomMemberAction(roomId: string, email: string, role: string) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('session')?.value

    const res = await fetch(`${API_URL}/rooms/${roomId}/members`, {
      method: 'POST',
      headers: {
        ...getAuthHeaders(token),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, role })
    })

    const data = await res.json()

    if (!res.ok) {
      throw new Error(data.error || 'Error al invitar miembro')
    }

    revalidatePath(`/rooms/${roomId}`)
    return data
  } catch (error: unknown) {
    console.error('addRoomMemberAction error:', error)
    if (error instanceof Error) {
      throw new Error(error.message)
    }
    throw new Error('Error al invitar miembro')
  }
}
