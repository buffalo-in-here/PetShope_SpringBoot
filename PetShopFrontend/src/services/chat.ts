import { apiGet, apiPost, apiPatch } from './api'
import type {
  ChatRoomResponse,
  ChatMessageResponse,
  CreateChatRoomRequest,
  ChatMessageRequest
} from './types'

/** Lấy hoặc tạo phòng DIRECT 1-1 với partner */
export function getOrCreateDirectRoom(partnerId: number): Promise<ChatRoomResponse> {
  return apiPost<ChatRoomResponse>(`/api/chat/rooms/direct?partnerId=${partnerId}`)
}

/** Tạo phòng GROUP mới */
export function createGroupRoom(payload: CreateChatRoomRequest): Promise<ChatRoomResponse> {
  return apiPost<ChatRoomResponse>('/api/chat/rooms/group', payload)
}

/** Lấy danh sách phòng chat mà user hiện tại đang tham gia */
export function getMyRooms(): Promise<ChatRoomResponse[]> {
  return apiGet<ChatRoomResponse[]>('/api/chat/rooms')
}

/** Lấy chi tiết phòng chat */
export function getRoomDetail(roomId: number): Promise<ChatRoomResponse> {
  return apiGet<ChatRoomResponse>(`/api/chat/rooms/${roomId}`)
}

/** Lấy lịch sử tin nhắn của 1 phòng */
export function getRoomMessages(roomId: number): Promise<ChatMessageResponse[]> {
  return apiGet<ChatMessageResponse[]>(`/api/chat/rooms/${roomId}/messages`)
}

/** Gửi tin nhắn qua REST API (sẽ broadcast real-time qua WebSocket) */
export function sendMessageRest(payload: ChatMessageRequest): Promise<ChatMessageResponse> {
  return apiPost<ChatMessageResponse>('/api/chat/messages', payload)
}

/** Đếm số tin nhắn chưa đọc của user */
export function getUnreadChatCount(): Promise<{ count: number }> {
  return apiGet<{ count: number }>('/api/chat/unread-count')
}

/** Đánh dấu tin nhắn đã đọc */
export function markChatMessageRead(messageId: number): Promise<void> {
  return apiPatch<void>(`/api/chat/${messageId}/read`)
}
