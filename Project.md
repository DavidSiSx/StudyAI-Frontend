```

```

# StudyAI — Contexto Front-End Completo

> Documento de referencia para el equipo de front-end. Cubre arquitectura, rutas, componentes, flujos, restricciones técnicas y decisiones de implementación basadas en la especificación del proyecto.

---

## 1. Stack tecnológico

| Capa          | Tecnología                                | Justificación                                                    |
| ------------- | ----------------------------------------- | ---------------------------------------------------------------- |
| Framework     | **Next.js 14 (App Router)**               | SSR, layouts anidados, Server Components, optimizado para Vercel |
| Lenguaje      | **TypeScript**                            | Tipado estático, integración nativa con shadcn/ui                |
| Estilos       | **Tailwind CSS**                          | Utility-first, tree-shaking, consistencia con shadcn             |
| Componentes   | **shadcn/ui**                             | Accesibles, customizables, sin lock-in, basados en Radix UI      |
| Estado global | **Zustand**o**React Context**             | Para sesión de usuario, org activa, preferencias                 |
| Server state  | **TanStack Query (React Query)**          | Cache, invalidación, refetch automático, manejo de loading/error |
| Formularios   | **react-hook-form + zod**                 | Validación tipada, integración nativa con shadcn/ui Form         |
| HTTP client   | **axios**o**fetch nativo**                | Interceptores para refresh de JWT, manejo de errores global      |
| Streaming     | **fetch con ReadableStream**              | Para el chat con respuestas en tiempo real del LLM               |
| Testing       | **Playwright**(E2E) +**Vitest**(unitario) | Definido en el proyecto                                          |
| Deploy        | **Vercel**                                | Mencionado explícitamente en la justificación del stack          |

---

## 2. Arquitectura de carpetas (App Router)

```
src/
├── app/
│   ├── (auth)/                          # Grupo sin layout de app
│   │   ├── layout.tsx                   # Layout mínimo: solo logo centrado
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── register/
│   │   │   └── page.tsx
│   │   ├── verify-email/
│   │   │   └── page.tsx
│   │   └── reset-password/
│   │       └── page.tsx
│   │
│   ├── (app)/                           # Grupo con sidebar + header
│   │   ├── layout.tsx                   # AppLayout: sidebar, header, toast provider
│   │   ├── dashboard/
│   │   │   ├── page.tsx                 # Server Component: fetch métricas
│   │   │   └── loading.tsx
│   │   ├── documents/
│   │   │   ├── page.tsx                 # Lista de documentos
│   │   │   ├── loading.tsx
│   │   │   └── [id]/
│   │   │       ├── page.tsx             # Detalle del documento
│   │   │       └── loading.tsx
│   │   ├── chat/
│   │   │   ├── page.tsx                 # Lista de sesiones de chat
│   │   │   └── [sessionId]/
│   │   │       ├── page.tsx             # Chat activo con streaming
│   │   │       └── loading.tsx
│   │   ├── flashcards/
│   │   │   ├── page.tsx                 # Lista de mazos
│   │   │   └── [deckId]/
│   │   │       └── page.tsx             # Sesión de repaso
│   │   ├── quizzes/
│   │   │   ├── page.tsx                 # Lista de exámenes
│   │   │   └── [quizId]/
│   │   │       └── page.tsx             # Quiz activo
│   │   ├── progress/
│   │   │   └── page.tsx                 # Dashboard de progreso extendido
│   │   └── settings/
│   │       ├── page.tsx                 # Ajustes de usuario
│   │       └── organization/
│   │           └── page.tsx             # Solo visible para rol admin
│   │
│   ├── page.tsx                         # Landing page
│   ├── layout.tsx                       # Root layout: fuentes, providers globales
│   ├── not-found.tsx
│   └── error.tsx
│
├── components/
│   ├── ui/                              # Componentes de shadcn/ui (auto-generados)
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   ├── MobileNav.tsx
│   │   └── AuthGuard.tsx               # HOC/wrapper que verifica JWT
│   ├── documents/
│   │   ├── DocumentCard.tsx
│   │   ├── DocumentGrid.tsx
│   │   ├── UploadDropzone.tsx
│   │   ├── UploadProgress.tsx
│   │   └── IndexingStatus.tsx          # Badge: indexando / listo / error
│   ├── chat/
│   │   ├── ChatContainer.tsx
│   │   ├── MessageBubble.tsx
│   │   ├── MessageInput.tsx
│   │   ├── SourceCitation.tsx          # Chip con número de página
│   │   ├── StreamingIndicator.tsx      # Animación de typing
│   │   └── ChatSessionList.tsx
│   ├── flashcards/
│   │   ├── FlashcardDeck.tsx
│   │   ├── FlashcardViewer.tsx         # Flip 3D
│   │   ├── DifficultyRating.tsx        # Difícil / Regular / Fácil
│   │   └── DeckCard.tsx
│   ├── quizzes/
│   │   ├── QuizQuestion.tsx
│   │   ├── MultipleChoice.tsx
│   │   ├── TrueFalse.tsx
│   │   ├── OpenAnswer.tsx
│   │   └── QuizResults.tsx
│   ├── dashboard/
│   │   ├── MetricCard.tsx
│   │   ├── StreakBadge.tsx
│   │   ├── ProgressChart.tsx
│   │   └── RecentActivity.tsx
│   └── shared/
│       ├── EmptyState.tsx
│       ├── ErrorBoundary.tsx
│       ├── LoadingSkeleton.tsx
│       ├── RoleBadge.tsx              # admin / member
│       └── OrgBadge.tsx
│
├── lib/
│   ├── api/
│   │   ├── client.ts                  # Instancia axios con interceptores JWT
│   │   ├── auth.ts                    # Llamadas de autenticación
│   │   ├── documents.ts
│   │   ├── chat.ts
│   │   ├── flashcards.ts
│   │   ├── quizzes.ts
│   │   └── dashboard.ts
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useDocuments.ts
│   │   ├── useChat.ts
│   │   ├── useStreaming.ts             # Hook para consumir ReadableStream
│   │   ├── useIndexingStatus.ts       # Polling del estado de indexación
│   │   └── useRole.ts                 # Devuelve rol del usuario en la org activa
│   ├── stores/
│   │   ├── authStore.ts               # Zustand: user, org, tokens
│   │   └── uiStore.ts                 # Zustand: sidebar open, tema
│   ├── validators/
│   │   ├── auth.schema.ts             # Zod schemas para login/registro
│   │   ├── document.schema.ts         # Validación de archivo antes de subir
│   │   └── chat.schema.ts
│   └── utils/
│       ├── formatters.ts              # Fechas, tamaños de archivo, etc.
│       ├── cn.ts                      # Utilidad clsx + twMerge
│       └── sanitize.ts               # Sanitización de inputs del chat
│
├── types/
│   ├── api.types.ts                   # Tipos que devuelve el backend
│   ├── auth.types.ts
│   ├── document.types.ts
│   ├── chat.types.ts
│   └── flashcard.types.ts
│
└── middleware.ts                       # Protección de rutas con JWT
```

---

## 3. Tipos base del dominio

```typescript
// types/auth.types.ts
interface User {
  id: string // UUID
  email: string
  name: string
  role: 'admin' | 'member'
  is_active: boolean
  organization_id: string
  created_at: string
}

interface Organization {
  id: string // UUID
  name: string
  slug: string // varchar unique
  plan: 'free' | 'pro'
  created_at: string
  updated_at: string
}

interface AuthTokens {
  access_token: string // expira en 15 min
  token_type: 'bearer'
  // refresh_token viene en cookie HttpOnly, NO en este objeto
}

// types/document.types.ts
interface Document {
  id: string // UUID
  organization_id: string
  uploaded_by_user_id: string
  title: string
  file_path: string
  file_size_bytes: number
  page_count: number
  status: 'pending' | 'indexing' | 'ready' | 'error'
  tokens: number
  created_at: string
}

interface DocumentChunk {
  id: string
  document_id: string
  chunk_index: number
  content: string
  page_number: number
  vector_id: string
  tokens: number
  created_at: string
}

// types/chat.types.ts
interface ChatSession {
  id: string // UUID
  user_id: string
  organization_id: string
  title: string
  document_ids: string[] // jsonb — documentos contexto de la sesión
  created_at: string
  updated_at: string
}

interface ChatMessage {
  id: string
  chat_session_id: string
  role: 'user' | 'ai'
  content: string
  sources: Source[] // jsonb — páginas citadas por la IA
  tokens_used: number
  created_at: string
}

interface Source {
  document_id: string
  document_title: string
  page_number: number
  chunk_content: string // fragmento relevante para mostrar tooltip
}

// types/flashcard.types.ts
interface FlashcardDeck {
  id: string
  user_id: string
  document_id: string
  name: string
  card_count: number
  created_at: string
}

interface Flashcard {
  id: string
  deck_id: string
  question: string
  answer: string
  difficulty: 'easy' | 'medium' | 'hard'
  created_at: string
}

interface StudyProgress {
  id: string
  user_id: string
  flashcard_id: string
  last_reviewed: string
}

interface ApiKey {
  id: string
  user_id: string
  key_hash: string // nunca se muestra el key completo después de crearse
  last_used_at: string
}

interface WebhookEvent {
  id: string
  organization_id: string
  event_type: string
  payload: Record<string, unknown>
}
```

---

## 4. Middleware y protección de rutas

```typescript
// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_ROUTES = ['/', '/login', '/register', '/verify-email', '/reset-password']
const ADMIN_ROUTES = ['/settings/organization']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const accessToken = request.cookies.get('access_token')?.value

  // Rutas públicas: dejar pasar
  if (PUBLIC_ROUTES.some((r) => pathname.startsWith(r))) {
    return NextResponse.next()
  }

  // Sin token: redirigir a login
  if (!accessToken) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Rutas de admin: verificar rol en el token (claim 'role')
  // El backend incluye el rol en el payload del JWT
  if (ADMIN_ROUTES.some((r) => pathname.startsWith(r))) {
    try {
      const payload = JSON.parse(atob(accessToken.split('.')[1]))
      if (payload.role !== 'admin') {
        return NextResponse.redirect(new URL('/dashboard', request.url))
      }
    } catch {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
```

---

## 5. Cliente HTTP con interceptor de JWT

El `access_token` vive en memoria (Zustand) y el `refresh_token` en cookie HttpOnly. El interceptor renueva el token transparentemente antes de que expire.

```typescript
// lib/api/client.ts
import axios from 'axios'
import { useAuthStore } from '@/lib/stores/authStore'

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true, // Necesario para enviar la cookie HttpOnly del refresh_token
  headers: { 'Content-Type': 'application/json' },
})

// Request interceptor: adjuntar access_token
apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor: manejar 401 y renovar token
let isRefreshing = false
let failedQueue: Array<{ resolve: (value: unknown) => void; reject: (reason?: unknown) => void }> =
  []

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Encolar requests que llegaron mientras se refresheaba
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        }).then(() => apiClient(originalRequest))
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        // El refresh_token va automáticamente en la cookie HttpOnly
        const { data } = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/auth/refresh`,
          {},
          { withCredentials: true }
        )
        useAuthStore.getState().setAccessToken(data.access_token)
        failedQueue.forEach(({ resolve }) => resolve(null))
        failedQueue = []
        return apiClient(originalRequest)
      } catch (refreshError) {
        failedQueue.forEach(({ reject }) => reject(refreshError))
        failedQueue = []
        useAuthStore.getState().logout()
        window.location.href = '/login'
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    // Manejar rate limit (5 intentos de login por minuto)
    if (error.response?.status === 429) {
      error.userMessage = 'Demasiados intentos. Espera un momento antes de volver a intentarlo.'
    }

    return Promise.reject(error)
  }
)

export default apiClient
```

---

## 6. Store de autenticación (Zustand)

```typescript
// lib/stores/authStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
  user: User | null
  organization: Organization | null
  accessToken: string | null
  setAuth: (user: User, org: Organization, token: string) => void
  setAccessToken: (token: string) => void
  logout: () => void
  isAdmin: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      organization: null,
      accessToken: null,

      setAuth: (user, organization, accessToken) => set({ user, organization, accessToken }),

      setAccessToken: (accessToken) => set({ accessToken }),

      logout: () => set({ user: null, organization: null, accessToken: null }),

      isAdmin: () => get().user?.role === 'admin',
    }),
    {
      name: 'auth-storage',
      // Solo persistir user y org, nunca el token (va en memoria)
      partialize: (state) => ({
        user: state.user,
        organization: state.organization,
      }),
    }
  )
)
```

---

## 7. Flujos de usuario detallados

### 7.1 Registro y onboarding

```
1. /register
   → Formulario: nombre, email, password, confirmar password
   → Validación Zod antes de enviar:
     - email: formato válido
     - password: mínimo 8 caracteres (el back usa bcrypt cost factor 12)
     - confirm: debe coincidir
   → POST /api/auth/register
   → Respuesta exitosa → redirigir a /verify-email

2. /verify-email
   → Pantalla estática: "Revisa tu correo"
   → Botón: "Reenviar correo"
   → El usuario hace clic en el link del correo → backend activa cuenta
   → Redirigir a /login con query param ?verified=true → mostrar toast "Cuenta activada"

3. /login
   → POST /api/auth/login
   → Respuesta: { access_token, user, organization }
   → Guardar en Zustand, redirigir a /dashboard

4. Google OAuth
   → Botón dispara el flujo OAuth2 configurado en el backend (Authlib)
   → Callback maneja el backend, redirige al front con token en query param o cookie
```

### 7.2 Subida y procesamiento de documentos

```
1. Usuario arrastra PDF al UploadDropzone o hace clic en "Subir PDF"
2. Validación en el front ANTES de enviar:
   - Tipo MIME: solo application/pdf
   - Tamaño: máximo 50 MB (52,428,800 bytes)
   - Si falla: mostrar error inline, NO llamar al backend
3. POST /api/salas/{id}/documentos (multipart/form-data)
4. Backend devuelve el documento con status: 'indexing'
5. El documento aparece en la lista con badge "Indexando..."
6. El front hace polling cada 3-5 segundos a GET /api/documentos/{id}
   - Alternativa: WebSocket si el backend lo soporta (no está definido en el doc)
7. Cuando status cambia a 'ready': mostrar toast "Documento listo" + actualizar badge
8. Si status: 'error': mostrar badge rojo + opción de reintentar
```

### 7.3 Chat con documento (streaming)

```typescript
// lib/hooks/useChat.ts — Implementación del streaming
async function sendMessage(sessionId: string, message: string) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${useAuthStore.getState().accessToken}`,
    },
    body: JSON.stringify({ session_id: sessionId, message }),
  })

  if (!response.ok) throw new Error('Error en el chat')
  if (!response.body) throw new Error('Sin stream')

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let fullContent = ''

  // Agregar mensaje vacío del AI que se va llenando
  addOptimisticMessage({ role: 'ai', content: '', isStreaming: true })

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    const chunk = decoder.decode(value, { stream: true })
    fullContent += chunk
    updateStreamingMessage(fullContent)
  }

  // Al terminar el stream, el mensaje final incluye las fuentes
  // El backend envía al final un JSON con { sources: Source[] }
  finalizeMessage(fullContent)
}
```

**Estructura de la UI del chat:**

- El mensaje del usuario aparece inmediatamente (optimistic update)
- El mensaje de la IA aparece con animación de "typing" mientras llega el stream
- Cada token del LLM se va agregando al mensaje en tiempo real
- Al finalizar el stream, se renderizan los chips de fuente (página citada)
- Si el usuario envía otro mensaje mientras hay streaming: bloquear el input

### 7.4 Sesión de flashcards

```
1. Usuario abre un mazo desde /flashcards
2. Se muestran las cards en orden (o aleatorio)
3. Flip 3D al presionar la tarjeta o botón "Revelar"
4. Botones de dificultad: Difícil / Regular / Fácil
   → POST /api/study-progress con { flashcard_id, difficulty }
5. La app avanza a la siguiente tarjeta
6. Al terminar el mazo: pantalla de resultados con distribución de dificultad
7. Opción: repetir solo las "Difíciles"
```

### 7.5 Quiz / Examen de práctica

```
1. Seleccionar documento y tipo de preguntas (opción múltiple, V/F, abiertas)
2. POST /api/documentos/{id}/quiz → el backend genera las preguntas
3. Mostrar pantalla de loading mientras se genera (puede tardar)
4. Iniciar quiz: preguntas una por una
5. Para opción múltiple y V/F: selección inmediata, no avanza hasta elegir
6. Para preguntas abiertas: textarea + botón "Enviar respuesta"
7. Al terminar: POST /api/quiz/{id}/submit con todas las respuestas
8. Pantalla de resultados:
   - Calificación final (ej. 7/10)
   - Por pregunta: ✓ correcto / ✗ incorrecto + respuesta correcta + explicación
   - Opción: guardar como flashcard las preguntas falladas
```

---

## 8. Pantallas y componentes en detalle

### 8.1 Layout de la app (sidebar + header)

```tsx
// app/(app)/layout.tsx
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  )
}
```

**Sidebar — navegación principal:**

```
Logo + Nombre de la organización (viene de Zustand)
───────────────────────────────
Dashboard          (ti-layout-dashboard)
Documentos         (ti-file-text)
Chat               (ti-message)
Flashcards         (ti-cards)
Quizzes            (ti-pencil)
Mi Progreso        (ti-chart-bar)
───────────────────────────────
[Solo admin]
Organización       (ti-settings)
───────────────────────────────
Avatar + nombre de usuario
Cerrar sesión
```

**Header:**

- Nombre de la página actual (breadcrumb)
- Badge del plan de la organización (Free / Pro)
- Badge del rol del usuario (Admin / Member)
- Botón de notificaciones (para cuando el PDF termina de indexar)
- Avatar con menú desplegable: perfil, configuración, cerrar sesión

### 8.2 Dashboard

Datos que viene de `GET /api/usuarios/dashboard`:

```typescript
interface DashboardData {
  documents_uploaded: number
  questions_asked: number
  study_streak_days: number // racha de días consecutivos
  dominated_topics: number // temas con dominio > umbral
  recent_documents: Document[]
  topic_mastery: { topic: string; percentage: number }[]
}
```

**Componentes:**

- `MetricCard` ×4: documentos, preguntas, racha (con emoji 🔥), temas dominados
- `RecentDocuments`: lista de últimos 5 documentos con acceso rápido
- `TopicMastery`: barras de progreso por tema
- `RecentChatSessions`: últimas 3 sesiones con el documento asociado

### 8.3 Gestión de documentos

**Estados posibles de un documento:**

```typescript
type DocumentStatus = 'pending' | 'indexing' | 'ready' | 'error'

const STATUS_CONFIG = {
  pending: { label: 'Pendiente', color: 'gray', icon: 'ti-clock' },
  indexing: { label: 'Indexando…', color: 'amber', icon: 'ti-loader-2' }, // animado
  ready: { label: 'Listo', color: 'green', icon: 'ti-circle-check' },
  error: { label: 'Error', color: 'red', icon: 'ti-alert-circle' },
}
```

**DocumentCard — información que muestra:**

- Nombre del archivo (truncado si es largo)
- Tamaño formateado (ej. "4.2 MB")
- Número de páginas
- Fecha de subida (relativa: "hace 2 horas")
- Badge de estado
- Menú de acciones: Chatear, Generar Flashcards, Generar Resumen, Eliminar

**UploadDropzone:**

```typescript
const validateFile = (file: File): string | null => {
  if (file.type !== 'application/pdf') {
    return 'Solo se permiten archivos PDF'
  }
  if (file.size > 52_428_800) {
    // 50 MB en bytes
    return `El archivo supera el límite de 50 MB (${formatFileSize(file.size)})`
  }
  return null
}
```

### 8.4 Chat

**Layout:**

```
┌─────────────────────────────────────────────────┐
│ Header: título de sesión + documento activo      │
├──────────────────┬──────────────────────────────┤
│ Lista de         │ Área de mensajes              │
│ sesiones (izq)   │                               │
│                  │  [Burbuja usuario]            │
│ • Sesión 1       │         [Burbuja IA + fuente] │
│ • Sesión 2       │  [Burbuja usuario]            │
│ • ...            │         [Streaming...]        │
│                  ├──────────────────────────────┤
│                  │ Input + botón enviar          │
└──────────────────┴──────────────────────────────┘
```

**MessageBubble para respuestas de IA:**

```tsx
interface MessageBubbleProps {
  message: ChatMessage
  isStreaming?: boolean
}

// La burbuja de la IA incluye al final los chips de fuente:
// 📄 Cálculo II.pdf — p.34   📄 Cálculo II.pdf — p.51
// Al hacer hover: tooltip con el fragmento exacto del chunk
```

**Sanitización del input del chat** (requerimiento de seguridad explícito):

```typescript
// lib/utils/sanitize.ts
import DOMPurify from 'dompurify'

export function sanitizeChatInput(input: string): string {
  // Eliminar HTML/scripts
  const clean = DOMPurify.sanitize(input, { ALLOWED_TAGS: [] })
  // Limitar longitud
  return clean.trim().slice(0, 2000)
}
```

### 8.5 Flashcard Viewer (flip 3D)

```css
/* Implementación CSS pura del flip */
.flashcard-scene {
  perspective: 1000px;
}

.flashcard {
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.6s;
  cursor: pointer;
}

.flashcard.flipped {
  transform: rotateY(180deg);
}

.flashcard-front,
.flashcard-back {
  position: absolute;
  backface-visibility: hidden;
}

.flashcard-back {
  transform: rotateY(180deg);
}
```

---

## 9. Manejo de errores global

```typescript
// Códigos de error del backend y su traducción al usuario
const ERROR_MESSAGES: Record<number, string> = {
  400: 'Los datos enviados no son válidos.',
  401: 'Tu sesión expiró. Inicia sesión de nuevo.',
  403: 'No tienes permiso para realizar esta acción.',
  404: 'El recurso solicitado no existe.',
  413: 'El archivo supera el tamaño máximo permitido (50 MB).',
  415: 'Tipo de archivo no permitido. Solo se aceptan PDFs.',
  429: 'Demasiados intentos. Espera un momento.',
  500: 'Error del servidor. Intenta de nuevo más tarde.',
  503: 'El servicio está temporalmente no disponible.',
}

// Cada error llega al interceptor de axios → genera un toast automáticamente
// Errores de formulario (400 con detalle): se muestran inline en el campo
```

---

## 10. Seguridad en el front-end

Requerimientos explícitos del documento de arquitectura:

| Requerimiento                                 | Implementación en front                                                         |
| --------------------------------------------- | ------------------------------------------------------------------------------- |
| Passwords hasheados con bcrypt (cost 12+)     | Solo back — el front nunca hashea                                               |
| JWT access_token expira en 15 min             | Interceptor renueva automáticamente                                             |
| Refresh token en cookie HttpOnly              | El front nunca puede leerlo con JS — es transparente                            |
| Verificación de email antes de activar cuenta | Redirigir a /verify-email post-registro                                         |
| Rate limiting en login (5 intentos/IP/min)    | Manejar 429 con mensaje claro al usuario                                        |
| RBAC: admin y member                          | Middleware Next.js verifica rol en JWT para rutas de admin                      |
| Queries filtradas por organization_id         | El front confía en el backend — NUNCA enviar org_id manualmente en las requests |
| Validación de MIME y tamaño en uploads        | Validar en el front antes de llamar al backend                                  |
| Sanitización de inputs del chat               | DOMPurify + límite de longitud antes de enviar                                  |
| HTTPS + SameSite=Strict en cookies            | Config del backend — el front solo usa `withCredentials: true`                  |

**Regla crítica de multi-tenant:** El front NUNCA debe permitir al usuario especificar o cambiar el `organization_id`. Ese valor viene del JWT y el backend lo extrae. Si el front enviara un `organization_id` en el body, el backend debe ignorarlo y usar el del token.

---

## 11. Endpoints REST completos

### Auth

```
POST   /api/auth/register          → { user, organization, access_token }
POST   /api/auth/login             → { user, organization, access_token }
POST   /api/auth/logout            → 204 (limpia cookie refresh)
POST   /api/auth/refresh           → { access_token }  (usa cookie HttpOnly)
POST   /api/auth/verify-email      → { message }
POST   /api/auth/forgot-password   → { message }
POST   /api/auth/reset-password    → { message }
GET    /api/auth/me                → { user, organization }
```

### Organizaciones / Salas

```
GET    /api/salas                        → Organization[]
POST   /api/salas                        → Organization
GET    /api/salas/{id}                   → Organization
PUT    /api/salas/{id}                   → Organization (solo admin)
GET    /api/salas/{id}/members           → User[] (solo admin)
POST   /api/salas/{id}/members           → { message } (invitar)
DELETE /api/salas/{id}/members/{userId}  → 204 (solo admin)
PATCH  /api/salas/{id}/members/{userId}  → User (cambiar rol, solo admin)
```

### Documentos

```
GET    /api/salas/{id}/documentos        → Document[]
POST   /api/salas/{id}/documentos        → Document (multipart/form-data)
GET    /api/documentos/{id}             → Document (incluye status actualizado)
DELETE /api/documentos/{id}             → 204
GET    /api/documentos/{id}/chunks      → DocumentChunk[] (para debug)
POST   /api/documentos/{id}/summary     → { summary: string }
GET    /api/documentos/{id}/flashcards  → FlashcardDeck
POST   /api/documentos/{id}/quiz        → Quiz generado
```

### Chat

```
GET    /api/chat/sessions               → ChatSession[]
POST   /api/chat/sessions               → ChatSession (nueva sesión)
GET    /api/chat/sessions/{id}          → ChatSession + ChatMessage[]
POST   /api/chat                        → Stream (SSE o chunked transfer)
DELETE /api/chat/sessions/{id}          → 204
```

### Flashcards

```
GET    /api/flashcards/decks            → FlashcardDeck[]
GET    /api/flashcards/decks/{id}       → FlashcardDeck + Flashcard[]
DELETE /api/flashcards/decks/{id}       → 204
POST   /api/study-progress              → StudyProgress (registrar revisión)
GET    /api/study-progress              → StudyProgress[] (historial)
```

### Dashboard y progreso

```
GET    /api/usuarios/dashboard          → DashboardData
GET    /api/usuarios/progress           → Progreso detallado por tema
```

### API Keys y Webhooks (solo admin)

```
GET    /api/api-keys                    → ApiKey[] (sin mostrar el hash completo)
POST   /api/api-keys                    → { key: string } (única vez que se muestra)
DELETE /api/api-keys/{id}               → 204

GET    /api/webhooks                    → WebhookEvent[]
POST   /api/webhooks                    → WebhookEvent
DELETE /api/webhooks/{id}              → 204
```

---

## 12. Manejo de estado por sección

| Sección    | Estado servidor (React Query)                           | Estado local (useState/Zustand)               |
| ---------- | ------------------------------------------------------- | --------------------------------------------- |
| Auth       | `useQuery(['me'])`                                      | `authStore`: user, org, token                 |
| Documentos | `useQuery(['documents', orgId])`                        | Modal de upload abierto, archivo seleccionado |
| Indexación | `useQuery(['document', id], { refetchInterval: 3000 })` | —                                             |
| Chat       | `useQuery(['sessions'])`                                | Mensajes en stream, input actual, isStreaming |
| Flashcards | `useQuery(['deck', deckId])`                            | Índice de tarjeta actual, está dado vuelta    |
| Quiz       | `useQuery(['quiz', quizId])`                            | Respuesta seleccionada, tiempo transcurrido   |
| Dashboard  | `useQuery(['dashboard'])`                               | —                                             |

---

## 13. Decisiones pendientes (no definidas en el documento)

Estos puntos no están especificados en la arquitectura y el equipo de front debe decidirlos:

- **Notificación de fin de indexación:** ¿polling cada N segundos, WebSocket, o Server-Sent Events?
- **Visor de PDF en el chat:** ¿iframe, `react-pdf`, o solo mostrar el nombre del archivo con link de descarga?
- **Empty states:** diseño de las pantallas vacías para documentos, chat, flashcards
- **Responsive / mobile:** el documento no lo menciona — no es MVP
- **Internacionalización:** los embeddings soportan español/inglés — ¿la UI también?
- **Modo oscuro:** no mencionado — decisión de diseño libre
- **Paginación:** ¿cursor-based o página tradicional para listas largas de documentos?
- **Tiempo real de quiz:** ¿timer opcional mencionado como posibilidad?
- **Compartir sala:** ¿link de invitación o solo el admin puede agregar emails?
