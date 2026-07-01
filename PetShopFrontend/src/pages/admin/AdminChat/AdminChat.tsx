import { useState, useEffect, useRef } from 'react'
import AdminShell from '../../../layout/AdminShell/AdminShell'
import { getMyRooms, getRoomMessages } from '../../../services/chat'
import { wsService } from '../../../services/websocket'
import { getStoredUser } from '../../../services/auth'
import { showToast } from '../../../utils/alert'
import type { ChatRoomResponse, ChatMessageResponse } from '../../../services/types'
import { Send, UserRound, MessageSquare } from 'lucide-react'
import './AdminChat.css'

function AdminChat() {
  const currentUser = getStoredUser()
  const [rooms, setRooms] = useState<ChatRoomResponse[]>([])
  const [activeRoom, setActiveRoom] = useState<ChatRoomResponse | null>(null)
  const [messages, setMessages] = useState<ChatMessageResponse[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [loadingRooms, setLoadingRooms] = useState(true)
  const [loadingMessages, setLoadingMessages] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Tải danh sách phòng chat
  const fetchRooms = async () => {
    try {
      const data = await getMyRooms()
      setRooms(data)
    } catch (err: any) {
      showToast(err.message || 'Lỗi tải danh sách phòng chat', 'error')
    } finally {
      setLoadingRooms(false)
    }
  }

  useEffect(() => {
    fetchRooms()
    wsService.connect()
  }, [])

  // Tải tin nhắn khi chọn phòng
  useEffect(() => {
    if (!activeRoom) return

    const fetchMessages = async () => {
      setLoadingMessages(true)
      try {
        const data = await getRoomMessages(activeRoom.id)
        setMessages(data)
      } catch (err: any) {
        showToast(err.message || 'Lỗi tải tin nhắn', 'error')
      } finally {
        setLoadingMessages(false)
      }
    }

    fetchMessages()

    const subscription = wsService.subscribe(`/topic/chat/${activeRoom.id}`, (message: any) => {
      const msg: ChatMessageResponse = JSON.parse(message.body)
      setMessages((prev) => {
        // Tránh trùng tin nhắn
        if (prev.some((m) => m.id === msg.id)) return prev
        return [...prev, msg]
      })
    })

    return () => {
      if (subscription) {
        subscription.unsubscribe()
      }
    }
  }, [activeRoom])

  // Tự động cuộn xuống cuối khi có tin mới
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!newMessage.trim() || !activeRoom) return

    const payload = {
      roomId: activeRoom.id,
      content: newMessage.trim(),
    }

    // Gửi tin nhắn qua WebSocket STOMP
    wsService.send('/app/chat', payload)
    setNewMessage('')
  }

  const getPartnerName = (room: ChatRoomResponse) => {
    if (room.type === 'GROUP') {
      return room.name || `Nhóm #${room.id}`
    }
    const partner = room.members.find((m) => m.userId !== currentUser?.id)
    return partner ? partner.username : 'Khách hàng'
  }

  return (
    <AdminShell title="Hội thoại khách hàng" breadcrumb="Trang quản trị / Tin nhắn">
      <div className="admin-chat-container">
        {/* Sidebar chứa danh sách phòng */}
        <aside className="admin-chat-sidebar">
          <div className="sidebar-header">
            <h3>Danh sách chat</h3>
          </div>
          <div className="rooms-list">
            {loadingRooms ? (
              <p className="loading-text">Đang tải...</p>
            ) : rooms.length === 0 ? (
              <div className="empty-rooms">
                <MessageSquare size={32} />
                <p>Chưa có cuộc hội thoại nào</p>
              </div>
            ) : (
              rooms.map((room) => (
                <button
                  key={room.id}
                  type="button"
                  className={`room-item ${activeRoom?.id === room.id ? 'active' : ''}`}
                  onClick={() => setActiveRoom(room)}
                >
                  <div className="room-avatar">
                    <UserRound size={20} />
                  </div>
                  <div className="room-info">
                    <div className="room-name">{getPartnerName(room)}</div>
                    <div className="room-last-msg">
                      {room.lastMessage ? room.lastMessage.content : 'Chưa có tin nhắn'}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </aside>

        {/* Khung chat */}
        <section className="admin-chat-main">
          {activeRoom ? (
            <>
              <header className="chat-header">
                <h4>{getPartnerName(activeRoom)}</h4>
                <span className="room-type-badge">{activeRoom.type}</span>
              </header>

              <div className="chat-messages">
                {loadingMessages ? (
                  <p className="loading-text">Đang tải tin nhắn...</p>
                ) : messages.length === 0 ? (
                  <p className="empty-chat">Hãy gửi tin nhắn đầu tiên để bắt đầu hội thoại</p>
                ) : (
                  messages.map((msg) => {
                    const isMe = msg.senderId === currentUser?.id
                    return (
                      <div key={msg.id} className={`message-wrapper ${isMe ? 'me' : 'other'}`}>
                        {!isMe && <span className="message-sender">{msg.senderName}</span>}
                        <div className="message-bubble">{msg.content}</div>
                        <span className="message-time">
                          {new Date(msg.createDate).toLocaleTimeString('vi-VN', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    )
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="chat-input-area">
                <input
                  type="text"
                  placeholder="Nhập tin nhắn..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <button type="button" onClick={handleSend} className="send-btn" aria-label="Gửi">
                  <Send size={18} />
                </button>
              </div>
            </>
          ) : (
            <div className="chat-placeholder">
              <MessageSquare size={48} />
              <p>Chọn một cuộc hội thoại từ danh sách để bắt đầu chat</p>
            </div>
          )}
        </section>
      </div>
    </AdminShell>
  )
}

export default AdminChat
