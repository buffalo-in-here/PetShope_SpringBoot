import type { ReactNode } from 'react'
import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Heart, Search, ShoppingCart, UserRound, LayoutDashboard, Bell, MessageSquare, Send, X } from 'lucide-react'
import { getStoredUser, isAdmin } from '../../services/auth'
import Toasty from '../Toasty/Toasty'
import { getMyNotifications, getMyUnreadCount, markNotificationAsRead } from '../../services/notifications'
import { getOrCreateDirectRoom, getRoomMessages } from '../../services/chat'
import { wsService } from '../../services/websocket'
import { showToast, type ToastMessage } from '../../utils/alert'
import type { NotificationResponse, ChatRoomResponse, ChatMessageResponse } from '../../services/types'
import './ClientShell.css'

type ClientShellProps = {
  children: ReactNode
}

const clientLinks = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Giới thiệu', to: '/about' },
  { label: 'Sản phẩm', to: '/#products' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Liên hệ', to: '/contact' },
]

function ClientShell({ children }: ClientShellProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const user = getStoredUser()
  const showAdminLink = isAdmin(user)
  const [toast, setToast] = useState<ToastMessage | null>(null)

  // --- Notifications State ---
  const [unreadNotifCount, setUnreadNotifCount] = useState(0)
  const [notifications, setNotifications] = useState<NotificationResponse[]>([])
  const [showNotifDropdown, setShowNotifDropdown] = useState(false)

  // --- Chat Widget State ---
  const [showChatBox, setShowChatBox] = useState(false)
  const [activeRoom, setActiveRoom] = useState<ChatRoomResponse | null>(null)
  const [chatMessages, setChatMessages] = useState<ChatMessageResponse[]>([])
  const [newMessageText, setNewMessageText] = useState('')
  const [loadingChat, setLoadingChat] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  // Handle Toasty Events
  useEffect(() => {
    const handleToast = (e: Event) => {
      const customEvent = e as CustomEvent<ToastMessage>
      setToast(customEvent.detail)
    }
    window.addEventListener('app-toast', handleToast)
    return () => {
      window.removeEventListener('app-toast', handleToast)
    }
  }, [])

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null)
      }, 4000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  // --- Notifications Fetch & WebSocket ---
  useEffect(() => {
    if (!user) return

    const loadNotifications = async () => {
      try {
        const countRes = await getMyUnreadCount()
        setUnreadNotifCount(countRes.count)
        const listRes = await getMyNotifications()
        setNotifications(listRes)
      } catch (err) {
        console.error('Lỗi tải thông báo:', err)
      }
    }
    loadNotifications()

    wsService.connect()
    
    // Subscribe to private notifications
    const sub = wsService.subscribe(`/user/queue/notifications`, (message: any) => {
      const notif = JSON.parse(message.body) as NotificationResponse
      setNotifications((prev) => {
        if (prev.some(n => n.id === notif.id)) return prev
        return [notif, ...prev]
      })
      setUnreadNotifCount((prev) => prev + 1)
      showToast(`Thông báo mới: ${notif.title}`, 'info')
    })

    return () => {
      if (sub) sub.unsubscribe()
    }
  }, [user])

  // --- Chat Room Fetch & WebSocket Sub ---
  useEffect(() => {
    if (!showChatBox || !user) return

    const initChat = async () => {
      setLoadingChat(true)
      try {
        // Admin luôn được khởi tạo với ID là 1
        const room = await getOrCreateDirectRoom(1)
        setActiveRoom(room)
        const msgs = await getRoomMessages(room.id)
        setChatMessages(msgs)
      } catch (err) {
        console.error('Lỗi khởi tạo chat:', err)
      } finally {
        setLoadingChat(false)
      }
    }
    initChat()
  }, [showChatBox, user])

  useEffect(() => {
    if (!activeRoom || !showChatBox) return

    // Subscribe to real-time chat messages
    const sub = wsService.subscribe(`/topic/chat/${activeRoom.id}`, (message: any) => {
      const msg = JSON.parse(message.body) as ChatMessageResponse
      setChatMessages((prev) => {
        if (prev.some(m => m.id === msg.id)) return prev
        return [...prev, msg]
      })
    })

    return () => {
      if (sub) sub.unsubscribe()
    }
  }, [activeRoom, showChatBox])

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages, showChatBox])

  const handleNotificationClick = async (notif: NotificationResponse) => {
    setShowNotifDropdown(false)
    if (!notif.isRead) {
      try {
        await markNotificationAsRead(notif.id)
        setNotifications((prev) =>
          prev.map((n) => (n.id === notif.id ? { ...n, isRead: true } : n))
        )
        setUnreadNotifCount((prev) => Math.max(0, prev - 1))
      } catch (err) {
        console.error(err)
      }
    }
    if (notif.refUrl) {
      navigate(notif.refUrl)
    }
  }

  const handleSendChatMessage = () => {
    if (!newMessageText.trim() || !activeRoom) return
    const payload = {
      roomId: activeRoom.id,
      content: newMessageText.trim(),
    }
    wsService.send('/app/chat', payload)
    setNewMessageText('')
  }

  return (
    <main className="client-shell">
      <header className="client-header">
        <Link to="/" className="client-brand">
          <img src="/logo.png" alt="PetShop" height={40} style={{ objectFit: 'contain' }} />
        </Link>

        <nav className="client-nav" aria-label="Điều hướng cửa hàng">
          {clientLinks.map((item) => {
            const isActive = () => {
              if (item.to.includes('#')) {
                const [path, hash] = item.to.split('#')
                return location.pathname === path && location.hash === `#${hash}`
              }
              if (item.to === '/') {
                return location.pathname === '/' && location.hash === ''
              }
              return location.pathname === item.to
            }

            return (
              <Link
                key={item.label}
                to={item.to}
                className={isActive() ? 'active' : ''}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="client-actions">
          {showAdminLink && (
            <Link to="/admin/dashboard" title="Trang quản trị" aria-label="Trang quản trị">
              <LayoutDashboard size={18} aria-hidden="true" />
            </Link>
          )}
          <button type="button" aria-label="Tìm kiếm">
            <Search size={18} aria-hidden="true" />
          </button>

          {/* Notifications Icon & Dropdown */}
          {user && (
            <div className="client-bell-wrapper" style={{ position: 'relative' }}>
              <button
                type="button"
                aria-label="Thông báo"
                onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                className="client-bell-btn"
              >
                <Bell size={18} aria-hidden="true" />
                {unreadNotifCount > 0 && <span className="client-bell-badge">{unreadNotifCount}</span>}
              </button>

              {showNotifDropdown && (
                <div className="client-notif-dropdown">
                  <div className="client-notif-header">
                    <span>Thông báo mới</span>
                  </div>
                  <div className="client-notif-list">
                    {notifications.length === 0 ? (
                      <p className="client-notif-empty">Không có thông báo mới nào</p>
                    ) : (
                      notifications.map((notif) => (
                        <button
                          key={notif.id}
                          type="button"
                          className={`client-notif-item ${notif.isRead ? 'read' : 'unread'}`}
                          onClick={() => handleNotificationClick(notif)}
                        >
                          <div className="client-notif-title">{notif.title}</div>
                          <div className="client-notif-desc">{notif.content}</div>
                          <div className="client-notif-time">
                            {new Date(notif.createDate).toLocaleTimeString('vi-VN')}
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          <Link to="/login" aria-label="Đăng nhập">
            <UserRound size={18} aria-hidden="true" />
          </Link>
          <Link to="/cart" aria-label="Giỏ hàng">
            <ShoppingCart size={18} aria-hidden="true" />
          </Link>
        </div>
      </header>

      {children}

      {/* Floating Chat Bubble & Widget */}
      <div className="floating-chat-container">
        {showChatBox ? (
          <div className="chat-box-widget">
            <header className="chat-box-header">
              <div className="chat-box-title">
                <MessageSquare size={16} />
                <span>Trực tuyến hỗ trợ</span>
              </div>
              <button
                type="button"
                onClick={() => setShowChatBox(false)}
                className="chat-box-close"
                aria-label="Đóng chat"
              >
                <X size={16} />
              </button>
            </header>

            <div className="chat-box-body">
              {!user ? (
                <div className="chat-box-unauth">
                  <p>Vui lòng đăng nhập để bắt đầu chat trực tiếp với đội ngũ hỗ trợ.</p>
                  <Link to="/login" onClick={() => setShowChatBox(false)} className="chat-login-btn">
                    Đăng nhập ngay
                  </Link>
                </div>
              ) : loadingChat ? (
                <p className="chat-box-loading">Đang tải...</p>
              ) : (
                <div className="chat-box-messages">
                  {chatMessages.length === 0 ? (
                    <p className="chat-box-empty">Xin chào! Chúng tôi có thể giúp gì cho bạn?</p>
                  ) : (
                    chatMessages.map((msg) => {
                      const isMe = msg.senderId === user.id
                      return (
                        <div key={msg.id} className={`chat-box-bubble-wrapper ${isMe ? 'me' : 'other'}`}>
                          <div className="chat-box-bubble">{msg.content}</div>
                          <span className="chat-box-time">
                            {new Date(msg.createDate).toLocaleTimeString('vi-VN', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                      )
                    })
                  )}
                  <div ref={chatEndRef} />
                </div>
              )}
            </div>

            {user && (
              <div className="chat-box-footer">
                <input
                  type="text"
                  placeholder="Nhập nội dung..."
                  value={newMessageText}
                  onChange={(e) => setNewMessageText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                />
                <button
                  type="button"
                  onClick={handleSendChatMessage}
                  className="chat-box-send"
                  aria-label="Gửi tin nhắn"
                >
                  <Send size={16} />
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            type="button"
            className="chat-trigger-bubble"
            onClick={() => setShowChatBox(true)}
            aria-label="Nhắn tin với hỗ trợ"
          >
            <MessageSquare size={22} />
          </button>
        )}
      </div>

      {toast && (
        <div style={{ position: 'fixed', top: '96px', right: '24px', zIndex: 9999 }}>
          <Toasty message={toast.message} variant={toast.variant} />
        </div>
      )}

      <footer className="client-footer">
        <div className="footer-brand-col">
          <strong>PetShop</strong>
          <p>Đồng hành cùng bạn trong hành trình chăm sóc thú cưng khỏe mạnh và hạnh phúc. Cung cấp giống thú cưng thuần chủng và dịch vụ chăm sóc tận tâm.</p>
          <div className="footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="Youtube">
              <i className="fa-brands fa-youtube"></i>
            </a>
          </div>
        </div>

        <div className="footer-contact-col">
          <span>Thông tin liên hệ</span>
          <p className="contact-detail-line"><strong>Địa chỉ:</strong> 123 Đường Thú Cưng, Quận 1, TP. Hồ Chí Minh</p>
          <p className="contact-detail-line"><strong>Email:</strong> cskh@petshop.vn</p>
          <p className="contact-detail-line"><strong>Giờ làm việc:</strong> 8:00 - 21:00 (Hằng ngày)</p>
        </div>

        <div className="footer-hotline-col">
          <span>Hotline hỗ trợ</span>
          <strong className="footer-hotline-number">1900 6868</strong>
          <div className="footer-love-badge">
            <span>Yêu thương mỗi ngày</span>
            <Heart size={18} aria-hidden="true" />
          </div>
        </div>
      </footer>
    </main>
  )
}

export default ClientShell
