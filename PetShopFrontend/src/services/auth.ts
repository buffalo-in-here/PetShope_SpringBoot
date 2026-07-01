import { apiGet, apiPost, clearToken, setToken } from './api'
import type { LoginResponse, UserResponse } from './types'

const USER_KEY = 'petshop.auth.user'

export type AuthUser = UserResponse

export type RegisterPayload = {
  username: string
  password: string
  name?: string
  email?: string
  mobile?: string
  address?: string
}

function storeUser(user: AuthUser) {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function getStoredUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) {
    return null
  }
  try {
    return JSON.parse(raw) as AuthUser
  } catch {
    localStorage.removeItem(USER_KEY)
    return null
  }
}

export function isAdmin(user: AuthUser | null): boolean {
  if (!user || !user.roles) {
    return false
  }
  return user.roles.includes('ROLE_ADMIN') || user.roles.includes('ROLE_STAFF')
}

/** Đăng nhập thật qua POST /auth/login, lưu token + user. */
export async function login(username: string, password: string): Promise<AuthUser> {
  const data = await apiPost<LoginResponse>('/auth/login', { username, password })
  setToken(data.token)
  storeUser(data.user)
  return data.user
}

/** Đăng ký thật qua POST /auth/register (tự đăng nhập luôn). */
export async function register(payload: RegisterPayload): Promise<AuthUser> {
  const data = await apiPost<LoginResponse>('/auth/register', payload)
  setToken(data.token)
  storeUser(data.user)
  return data.user
}

export async function fetchMe(): Promise<AuthUser> {
  const user = await apiGet<AuthUser>('/auth/me')
  storeUser(user)
  return user
}

export function logout() {
  clearToken()
  localStorage.removeItem(USER_KEY)
}

/**
 * Shim tương thích cho các trang admin cũ đang dùng getAuthSession().role === 'admin'.
 * role suy ra từ quyền thật: ROLE_ADMIN/ROLE_STAFF -> 'admin', còn lại -> 'user'.
 */
export function getAuthSession(): { username: string; role: 'admin' | 'user' } | null {
  const user = getStoredUser()
  if (!user) {
    return null
  }
  return { username: user.username, role: isAdmin(user) ? 'admin' : 'user' }
}
