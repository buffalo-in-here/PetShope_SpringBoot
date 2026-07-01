import { apiPost } from './api'
import type { SaleOrderResponse } from './types'

export type PlaceOrderItem = {
  productId: number
  quantity: number
}

export type PlaceOrderPayload = {
  customerName: string
  customerMobile: string
  customerEmail?: string
  customerAddress?: string
  items: PlaceOrderItem[]
}

/** Đặt hàng (POST /api/orders) - giỏ hàng nằm ở client, gửi danh sách sản phẩm. */
export function placeOrder(payload: PlaceOrderPayload): Promise<SaleOrderResponse> {
  return apiPost<SaleOrderResponse>('/api/orders', payload)
}
