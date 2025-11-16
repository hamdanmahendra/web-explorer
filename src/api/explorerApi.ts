import type { ExplorerItem } from '../types/explorer'

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000/api/v1'

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`API ${path} ${res.status}: ${text}`)
  }

  return (await res.json()) as T
}

export async function apiFetchFolder(
  id: string,
  includeTrashed = false,
): Promise<{ folder: ExplorerItem; children: ExplorerItem[] }> {
  const q = includeTrashed ? '?includeTrashed=true' : ''
  return request(`/folders/${encodeURIComponent(id)}/children${q}`)
}

export async function apiCreateFolder(
  parentId: string,
  name: string,
): Promise<{ folder: ExplorerItem }> {
  return request('/folders', {
    method: 'POST',
    body: JSON.stringify({ parentId, name }),
  })
}

export async function apiRenameItem(
  id: string,
  name: string,
): Promise<{ item: ExplorerItem }> {
  return request(`/items/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify({ name }),
  })
}

export async function apiMoveToTrash(
  id: string,
): Promise<{ success: boolean }> {
  return request(`/items/${encodeURIComponent(id)}/trash`, {
    method: 'POST',
  })
}

export async function apiRestoreFromTrash(
  id: string,
): Promise<{ item: ExplorerItem }> {
  return request(`/items/${encodeURIComponent(id)}/restore`, {
    method: 'POST',
  })
}

export async function apiDeletePermanently(
  id: string,
): Promise<{ success: boolean }> {
  return request(`/items/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}

export async function apiSearch(params: {
  q: string
  folderId?: string
  scope?: 'current' | 'global'
}): Promise<{ results: ExplorerItem[] }> {
  const search = new URLSearchParams()
  search.set('q', params.q)
  if (params.folderId) search.set('folderId', params.folderId)
  if (params.scope) search.set('scope', params.scope)
  return request(`/search?${search.toString()}`)
}
