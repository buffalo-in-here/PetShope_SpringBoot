import type { ApiResponse } from './types'

const TOKEN_KEY = 'petshop.auth.token'

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

export class ApiError extends Error {
  code: number | string
  constructor(message: string, code: number | string) {
    super(message)
    this.code = code
  }
}

function authHeaders(): Record<string, string> {
  const token = getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

/**
 * Backend luôn trả HTTP 200 kèm body ApiResponse { code, message, data }.
 * Coi code === 200 là thành công, còn lại ném ApiError với message từ server.
 */
async function handle<T>(res: Response): Promise<T> {
  let body: ApiResponse<T> | null = null
  try {
    body = (await res.json()) as ApiResponse<T>
  } catch {
    throw new ApiError(`Lỗi mạng (HTTP ${res.status})`, res.status)
  }

  const code = body.code
  const ok = code === 200 || code === '200'
  if (!ok) {
    throw new ApiError(body.message ?? 'Có lỗi xảy ra', code)
  }
  return body.data
}

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(path, { headers: { ...authHeaders() } })
  return handle<T>(res)
}

export async function apiPost<T>(path: string, payload?: unknown): Promise<T> {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: payload !== undefined ? JSON.stringify(payload) : undefined,
  })
  return handle<T>(res)
}

export async function apiPut<T>(path: string, payload?: unknown): Promise<T> {
  const res = await fetch(path, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: payload !== undefined ? JSON.stringify(payload) : undefined,
  })
  return handle<T>(res)
}

export async function apiDelete<T>(path: string): Promise<T> {
  const res = await fetch(path, { method: 'DELETE', headers: { ...authHeaders() } })
  return handle<T>(res)
}

export async function apiPatch<T>(path: string, payload?: unknown): Promise<T> {
  const res = await fetch(path, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: payload !== undefined ? JSON.stringify(payload) : undefined,
  })
  return handle<T>(res)
}

/** Gửi multipart/form-data (dùng cho upload ảnh sản phẩm). Không tự set Content-Type. */
export async function apiSendForm<T>(path: string, method: 'POST' | 'PUT', form: FormData): Promise<T> {
  const res = await fetch(path, { method, headers: { ...authHeaders() }, body: form })
  return handle<T>(res)
}

/** Chuyển path ảnh từ backend (vd "product/x.webp") thành URL phục vụ qua /upload. */
export function imageUrl(path: string | null | undefined): string {
  if (!path) {
    return '/images/pet-house-login.jpg'
  }
  if (path.startsWith('http') || path.startsWith('/')) {
    return path
  }
  return `/upload/${path}`
}

/** Định dạng tiền VND: 12000000 -> "12.000.000 đ". */
export function formatVnd(value: number | null | undefined): string {
  if (value === null || value === undefined) {
    return '0 đ'
  }
  return `${Math.round(value).toLocaleString('vi-VN')} đ`
}
