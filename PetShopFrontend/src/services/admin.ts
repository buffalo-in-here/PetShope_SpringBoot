import { apiDelete, apiGet, apiPost, apiPut, apiSendForm } from './api'
import type {
  CategoryResponse,
  DashboardResponse,
  PageResponse,
  ProductResponse,
  SaleOrderResponse,
  UserResponse,
} from './types'

// ---- Dashboard ----
export function fetchDashboard(): Promise<DashboardResponse> {
  return apiGet<DashboardResponse>('/api/admin/dashboard')
}

// ---- Categories ----
export type CategoryPayload = {
  name: string
  description?: string
  seo?: string
}

export function adminListCategories(page = 1): Promise<PageResponse<CategoryResponse>> {
  return apiGet<PageResponse<CategoryResponse>>(`/api/admin/categories?page=${page}`)
}

export function adminGetCategory(id: number): Promise<CategoryResponse> {
  return apiGet<CategoryResponse>(`/api/admin/categories/${id}`)
}

export function adminCreateCategory(payload: CategoryPayload): Promise<CategoryResponse> {
  return apiPost<CategoryResponse>('/api/admin/categories', payload)
}

export function adminUpdateCategory(id: number, payload: CategoryPayload): Promise<CategoryResponse> {
  return apiPut<CategoryResponse>(`/api/admin/categories/${id}`, payload)
}

export function adminDeleteCategory(id: number): Promise<void> {
  return apiDelete<void>(`/api/admin/categories/${id}`)
}

// ---- Products ----
export type ProductSearch = {
  status?: number
  categoryId?: number
  keyword?: string
  beginDate?: string
  endDate?: string
  page?: number
}

export function adminListProducts(search: ProductSearch = {}): Promise<PageResponse<ProductResponse>> {
  const params = new URLSearchParams()
  Object.entries(search).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, String(value))
    }
  })
  const qs = params.toString()
  return apiGet<PageResponse<ProductResponse>>(`/api/admin/products${qs ? `?${qs}` : ''}`)
}

export function adminGetProduct(id: number): Promise<ProductResponse> {
  return apiGet<ProductResponse>(`/api/admin/products/${id}`)
}

/** Tạo/sửa product gửi multipart: các field ProductRequest + avatarFile + imageFiles. */
export function adminCreateProduct(form: FormData): Promise<ProductResponse> {
  return apiSendForm<ProductResponse>('/api/admin/products', 'POST', form)
}

export function adminUpdateProduct(id: number, form: FormData): Promise<ProductResponse> {
  return apiSendForm<ProductResponse>(`/api/admin/products/${id}`, 'PUT', form)
}

export function adminDeleteProduct(id: number): Promise<void> {
  return apiDelete<void>(`/api/admin/products/${id}`)
}

// ---- Users ----
export type UserPayload = {
  username?: string
  password?: string
  name?: string
  email?: string
  mobile?: string
  address?: string
  roleName?: string
}

export function adminListUsers(page = 1): Promise<PageResponse<UserResponse>> {
  return apiGet<PageResponse<UserResponse>>(`/api/admin/users?page=${page}`)
}

export function adminGetUser(id: number): Promise<UserResponse> {
  return apiGet<UserResponse>(`/api/admin/users/${id}`)
}

export function adminCreateUser(payload: UserPayload): Promise<UserResponse> {
  return apiPost<UserResponse>('/api/admin/users', payload)
}

export function adminUpdateUser(id: number, payload: UserPayload): Promise<UserResponse> {
  return apiPut<UserResponse>(`/api/admin/users/${id}`, payload)
}

export function adminDeleteUser(id: number): Promise<void> {
  return apiDelete<void>(`/api/admin/users/${id}`)
}

// ---- Orders ----
export function adminListOrders(page = 1): Promise<PageResponse<SaleOrderResponse>> {
  return apiGet<PageResponse<SaleOrderResponse>>(`/api/admin/orders?page=${page}`)
}

export function adminGetOrder(id: number): Promise<SaleOrderResponse> {
  return apiGet<SaleOrderResponse>(`/api/admin/orders/${id}`)
}

export function adminDeleteOrder(id: number): Promise<void> {
  return apiDelete<void>(`/api/admin/orders/${id}`)
}
