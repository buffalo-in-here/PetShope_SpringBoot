import { apiGet, apiPost } from './api'
import type {
  CategoryResponse,
  PageResponse,
  ProductDetailResponse,
  ProductResponse,
  ProductReviewResponse,
} from './types'

export type ProductQuery = {
  page?: number
  keyWord?: string
  beginPrice?: string
  endPrice?: string
  categoryId?: number
  sortBy?: string
  minRating?: number
}

function toQuery(params: Record<string, string | number | undefined>): string {
  const search = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.append(key, String(value))
    }
  })
  const qs = search.toString()
  return qs ? `?${qs}` : ''
}

export function fetchProducts(query: ProductQuery = {}): Promise<PageResponse<ProductResponse>> {
  return apiGet<PageResponse<ProductResponse>>(`/api/products${toQuery(query)}`)
}

export function fetchProductDetail(id: number): Promise<ProductDetailResponse> {
  return apiGet<ProductDetailResponse>(`/api/products/${id}`)
}

export function fetchCategories(): Promise<CategoryResponse[]> {
  return apiGet<CategoryResponse[]>('/api/categories')
}

export function fetchReviews(productId: number): Promise<ProductReviewResponse[]> {
  return apiGet<ProductReviewResponse[]>(`/api/products/${productId}/reviews`)
}

export function addReview(
  productId: number,
  payload: { rating: number; comment: string },
): Promise<ProductReviewResponse> {
  return apiPost<ProductReviewResponse>(`/api/products/${productId}/reviews`, payload)
}
