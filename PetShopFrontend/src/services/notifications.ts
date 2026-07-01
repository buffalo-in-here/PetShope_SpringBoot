import { apiGet, apiPatch } from './api'
import type { NotificationResponse } from './types'

/** Admin lấy danh sách thông báo */
export function getAdminNotifications(): Promise<NotificationResponse[]> {
  return apiGet<NotificationResponse[]>('/api/notifications/admin')
}

/** Admin lấy số thông báo chưa đọc */
export function getAdminUnreadCount(): Promise<{ count: number }> {
  return apiGet<{ count: number }>('/api/notifications/admin/unread-count')
}

/** Client lấy danh sách thông báo của mình */
export function getMyNotifications(): Promise<NotificationResponse[]> {
  return apiGet<NotificationResponse[]>('/api/notifications/me')
}

/** Client lấy số thông báo chưa đọc của mình */
export function getMyUnreadCount(): Promise<{ count: number }> {
  return apiGet<{ count: number }>('/api/notifications/me/unread-count')
}

/** Đánh dấu thông báo đã đọc */
export function markNotificationAsRead(id: number): Promise<void> {
  return apiPatch<void>(`/api/notifications/${id}/read`)
}
