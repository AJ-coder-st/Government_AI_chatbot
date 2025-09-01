export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

const DEFAULT_TIMEOUT = 15000

const apiBase = process.env.NEXT_PUBLIC_API_BASE?.replace(/\/$/, '') || '' // with Next rewrites, empty means proxy to /api

function withTimeout<T>(p: Promise<T>, ms = DEFAULT_TIMEOUT): Promise<T> {
  return new Promise((resolve, reject) => {
    const id = setTimeout(() => reject(new Error('Request timed out')), ms)
    p.then((v) => { clearTimeout(id); resolve(v) }).catch((e) => { clearTimeout(id); reject(e) })
  })
}

export function getToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('auth_token')
}

export function setToken(token: string | null) {
  if (typeof window === 'undefined') return
  if (token) localStorage.setItem('auth_token', token)
  else localStorage.removeItem('auth_token')
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  }
  const token = getToken()
  if (token) headers['Authorization'] = `Bearer ${token}`

  const url = `${apiBase}/api${path}`
  const res = await withTimeout(fetch(url, { ...options, headers }))
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || `HTTP ${res.status}`)
  }
  const json = await res.json().catch(() => ({}))
  return json as T
}

export const api = {
  // Auth
  register: (payload: { name: string; email: string; password: string; aadhaar?: string; phone?: string }) =>
    request<{ success: boolean; token: string; user: any }>(`/auth/register`, { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload: { email: string; password: string }) =>
    request<{ success: boolean; token: string; user: any }>(`/auth/login`, { method: 'POST', body: JSON.stringify(payload) }),

  // Chat
  chat: (payload: { query: string }) =>
    request<{ success?: boolean; reply?: string; message?: string }>(`/chat`, { method: 'POST', body: JSON.stringify(payload) }),

  // Documents
  uploadDocument: async (payload: { type: string; number: string; file: File }) => {
    const form = new FormData()
    form.append('type', payload.type)
    form.append('number', payload.number)
    form.append('file', payload.file)

    const headers: HeadersInit = {}
    const token = getToken()
    if (token) (headers as any)['Authorization'] = `Bearer ${token}`

    const url = `${apiBase}/api/documents/upload`
    const res = await withTimeout(fetch(url, { method: 'POST', body: form, headers }))
    if (!res.ok) throw new Error(await res.text())
    return res.json()
  },
  listDocuments: () => request<{ data: any[] }>(`/documents`, { method: 'GET' }),
  verifyDocument: (id: string) => request(`/documents/${id}/verify`, { method: 'POST' }),
}
