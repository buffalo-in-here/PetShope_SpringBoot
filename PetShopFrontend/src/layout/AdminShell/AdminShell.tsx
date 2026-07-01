import type { ReactNode } from 'react'
import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Bell, CalendarDays, Home, LogOut, Package, Tag, Users, MessageSquare } from 'lucide-react'
import { getAuthSession, logout } from '../../services/auth'
import { getAdminNotifications, getAdminUnreadCount, markNotificationAsRead } from '../../services/notifications'
import { wsService } from '../../services/websocket'
import { showToast } from '../../utils/alert'
import type { NotificationResponse } from '../../services/types'
import './AdminShell.css'

type AdminShellProps = {
  title: string
  breadcrumb?: string
  children: ReactNode
}

const adminLinks = [
  {
    label: 'Bảng điều khiển',
    to: '/admin/dashboard',
    icon: Home,
  },
  {
    label: 'Danh mục',
    to: '/admin/categories',
    icon: Tag,
  },
  {
    label: 'Sản phẩm',
    to: '/admin/products',
    icon: Package,
  },
  {
    label: 'Người dùng',
    to: '/admin/users',
    icon: Users,
  },
  {
    label: 'Đơn hàng',
    to: '/admin/orders',
    icon: CalendarDays,
  },
  {
    label: 'Tin nhắn',
    to: '/admin/chat',
    icon: MessageSquare,
  },
]

function AdminShell({ title, breadcrumb = 'Bảng điều khiển', children }: AdminShellProps) {
  const navigate = useNavigate()
  const session = getAuthSession()
  const [unreadCount, setUnreadCount] = useState(0)
  const [notifications, setNotifications] = useState<NotificationResponse[]>([])
  const [showNotifications, setShowNotifications] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  useEffect(() => {
    const initNotifications = async () => {
      try {
        const countRes = await getAdminUnreadCount()
        setUnreadCount(countRes.count)
        const listRes = await getAdminNotifications()
        setNotifications(listRes)
      } catch (err) {
        console.error('Error fetching admin notifications', err)
      }
    }
    initNotifications()

    wsService.connect()
    const sub = wsService.subscribe('/topic/admin-notifications', (message) => {
      const notif = JSON.parse(message.body) as NotificationResponse
      setNotifications((prev) => {
        if (prev.some(n => n.id === notif.id)) return prev
        return [notif, ...prev]
      })
      setUnreadCount((prev) => prev + 1)
      showToast(`Thông báo mới: ${notif.title}`, 'info')
    })

    return () => {
      if (sub) {
        sub.unsubscribe()
      }
    }
  }, [])

  const handleNotificationClick = async (notif: NotificationResponse) => {
    setShowNotifications(false)
    if (!notif.isRead) {
      try {
        await markNotificationAsRead(notif.id)
        setNotifications((prev) =>
          prev.map((n) => (n.id === notif.id ? { ...n, isRead: true } : n))
        )
        setUnreadCount((prev) => Math.max(0, prev - 1))
      } catch (err) {
        console.error('Error marking notification as read', err)
      }
    }
    if (notif.refUrl) {
      // Vì refUrl từ backend là URL kiểu /api/admin/orders/1, ta chuyển thành client route nếu cần
      if (notif.refUrl.includes('/api/admin/orders')) {
        navigate('/admin/orders')
      } else if (notif.refUrl.includes('/api/products')) {
        navigate('/admin/products')
      } else {
        navigate(notif.refUrl)
      }
    }
  }

  return (
    <main className="admin-shell">
      <aside className="admin-shell-sidebar">
        <Link to="/admin/dashboard" className="admin-shell-brand">
          <img src="/logo.png" alt="PetShop" height={32} style={{ objectFit: 'contain' }} />
          <strong>PetShop</strong>
        </Link>

        <nav className="admin-shell-nav" aria-label="Điều hướng quản trị">
          {adminLinks.map((item) => {
            const Icon = item.icon

            return (
              <NavLink key={item.to} to={item.to}>
                <Icon aria-hidden="true" size={18} />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="admin-shell-auth">
          <Link to="/admin/login">Đăng nhập</Link>
          <Link to="/signup">Đăng ký</Link>
          <button type="button" onClick={handleLogout}>
            <LogOut aria-hidden="true" size={18} />
            Đăng xuất
          </button>
        </div>
      </aside>

      <section className="admin-shell-main">
        <header className="admin-shell-topbar">
          <div>
            <strong>Xin chào, {session?.username ?? 'quản trị viên'}</strong>
          </div>
          <div className="admin-bell-container" style={{ position: 'relative' }}>
            <button
              type="button"
              aria-label="Thông báo"
              onClick={() => setShowNotifications(!showNotifications)}
              className="admin-bell-btn"
            >
              <Bell aria-hidden="true" size={20} />
              {unreadCount > 0 && <span className="admin-bell-badge">{unreadCount}</span>}
            </button>

            {showNotifications && (
              <div className="admin-notif-dropdown">
                <div className="admin-notif-header">
                  <h5>Thông báo mới nhận</h5>
                </div>
                <div className="admin-notif-list">
                  {notifications.length === 0 ? (
                    <p className="admin-notif-empty">Không có thông báo nào</p>
                  ) : (
                    notifications.map((notif) => (
                      <button
                        key={notif.id}
                        type="button"
                        className={`admin-notif-item ${notif.isRead ? 'read' : 'unread'}`}
                        onClick={() => handleNotificationClick(notif)}
                      >
                        <div className="admin-notif-title">{notif.title}</div>
                        <div className="admin-notif-content">{notif.content}</div>
                        <div className="admin-notif-time">
                          {new Date(notif.createDate).toLocaleString('vi-VN')}
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </header>

        <section className="admin-shell-content">
          <div className="admin-shell-title">
            <div>
              <h1>{title}</h1>
              <p>{breadcrumb}</p>
            </div>
            <select aria-label="Ngày báo cáo">
              <option>Tháng 8</option>
              <option>Tháng 7</option>
              <option>Tháng 6</option>
            </select>
          </div>
          {children}
        </section>
      </section>
    </main>
  )
}

export default AdminShell
