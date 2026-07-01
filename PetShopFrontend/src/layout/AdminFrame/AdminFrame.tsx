import type { ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Bell, CalendarDays, Home, LogOut, Package, Tag, Users, Globe } from 'lucide-react'
import { getAuthSession, logout } from '../../services/auth'
import '../AdminShell/AdminShell.css'
import './AdminFrame.css'

type AdminFrameProps = {
  title: string
  breadcrumb?: string
  showTimeFilter?: boolean
  hideHeader?: boolean
  children: ReactNode
}

const adminLinks = [
  { label: 'Bảng điều khiển', to: '/admin/dashboard', icon: Home },
  { label: 'Danh mục', to: '/admin/categories', icon: Tag },
  { label: 'Sản phẩm', to: '/admin/products', icon: Package },
  { label: 'Người dùng', to: '/admin/users', icon: Users },
  { label: 'Đơn hàng', to: '/admin/orders', icon: CalendarDays },
  { label: 'Xem Cửa Hàng', to: '/', icon: Globe },
]

function AdminFrame({ title, breadcrumb = 'Quản trị PetShop', showTimeFilter = false, hideHeader = false, children }: AdminFrameProps) {
  const navigate = useNavigate()
  const session = getAuthSession()

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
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
          <button type="button" aria-label="Thông báo">
            <Bell aria-hidden="true" size={20} />
            <span>5</span>
          </button>
        </header>

        <section className="admin-shell-content">
          {!hideHeader && (
            <div className="admin-shell-title">
              <div>
                <h1>{title}</h1>
                <p>{breadcrumb}</p>
              </div>
              {showTimeFilter && (
                <select aria-label="Ngày báo cáo">
                  <option>Tháng 8</option>
                  <option>Tháng 7</option>
                  <option>Tháng 6</option>
                </select>
              )}
            </div>
          )}
          {children}
        </section>
      </section>
    </main>
  )
}

export default AdminFrame
