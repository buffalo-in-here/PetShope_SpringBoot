import { Link, Navigate, useNavigate } from 'react-router-dom'
import {
  Bell,
  CalendarDays,
  CircleDollarSign,
  FilePlus2,
  Globe2,
  Home,
  LogOut,
  Menu,
  Package,
  ShoppingCart,
  Tag,
  UserPlus,
  Users,
} from 'lucide-react'
import { getAuthSession, logout } from '../../../services/auth'
import './AdminDashboard.css'

const statCards = [
  {
    label: 'Khách hàng mới',
    value: '32',
    icon: UserPlus,
  },
  {
    label: 'Doanh thu của tháng',
    value: '128,400,000',
    icon: CircleDollarSign,
  },
  {
    label: 'Sản phẩm mới',
    value: '18',
    icon: FilePlus2,
  },
  {
    label: 'Tổng sản phẩm',
    value: '246',
    icon: Globe2,
  },
]

const sidebarItems = [
  {
    label: 'Bảng điều khiển',
    icon: Home,
  },
  {
    label: 'Danh mục',
    icon: Tag,
  },
  {
    label: 'Sản phẩm',
    icon: Package,
  },
  {
    label: 'Người dùng',
    icon: Users,
  },
  {
    label: 'Đơn hàng',
    icon: CalendarDays,
  },
]

const tableRows = [
  ['Hanna Gover', 'Quản trị hệ thống', 'Đang kiểm thử', '35', '$96K'],
  ['Daniel Kristeen', 'Giao diện bán hàng', 'Hoàn tất', '32', '$85K'],
  ['Julian Josephs', 'Hồ sơ thú cưng', 'Hoàn tất', '29', '$81K'],
  ['Jan Petrovic', 'Quản lý kho', 'Đang xử lý', '23', '$80K'],
]

function AdminDashboard() {
  const navigate = useNavigate()
  const session = getAuthSession()

  if (!session || session.role !== 'admin') {
    return <Navigate to="/admin/login" replace />
  }

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <main className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-brand">
          <img src="/logo.png" alt="PetShop" height={32} style={{ objectFit: 'contain' }} />
          <strong>PetShop</strong>
        </div>

        <nav className="admin-sidebar-nav" aria-label="Điều hướng quản trị">
          {sidebarItems.map((item) => {
            const Icon = item.icon

            return (
              <a href="#dashboard" key={item.label} className="admin-sidebar-link">
                <Icon aria-hidden="true" size={18} />
                <span>{item.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="admin-sidebar-auth">
          <Link to="/admin/login">Đăng nhập</Link>
          <Link to="/signup">Đăng ký</Link>
          <button type="button" onClick={handleLogout}>
            <LogOut aria-hidden="true" size={18} />
            Đăng xuất
          </button>
        </div>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <button className="admin-menu-button" type="button" aria-label="Mở menu">
            <Menu aria-hidden="true" size={22} />
          </button>
          <div className="admin-topbar-actions">
            <button type="button" aria-label="Thông báo">
              <Bell aria-hidden="true" size={20} />
              <span>5</span>
            </button>
            <strong>Xin chào, {session.username}</strong>
          </div>
        </header>

        <div className="admin-page-content">
          <div className="admin-page-title">
            <div>
              <h1>Xin chào {session.username}!</h1>
              <p>Bảng điều khiển</p>
            </div>
            <select aria-label="Ngày báo cáo">
              <option>Tháng 8</option>
              <option>Tháng 7</option>
              <option>Tháng 6</option>
            </select>
          </div>

          <section className="admin-stats-grid" aria-label="Thống kê bảng điều khiển">
            {statCards.map((card) => {
              const Icon = card.icon

              return (
                <article className="admin-stat-card" key={card.label}>
                  <div>
                    <strong>{card.value}</strong>
                    <span>{card.label}</span>
                  </div>
                  <Icon aria-hidden="true" size={28} />
                </article>
              )
            })}
          </section>

          <section className="admin-analytics-grid">
            <article className="admin-card">
              <h2>Tổng doanh số bán hàng</h2>
              <div className="donut-chart" aria-hidden="true"></div>
              <div className="metric-list">
                <span>Bán hàng trực tiếp <strong>$2346</strong></span>
                <span>Bán hàng giới thiệu <strong>$2108</strong></span>
                <span>Bán hàng kết hợp <strong>$1204</strong></span>
              </div>
            </article>

            <article className="admin-card">
              <h2>Thu nhập ròng</h2>
              <div className="bar-chart" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
              <p className="admin-card-note">Doanh số bán hàng của tháng này</p>
            </article>

            <article className="admin-card">
              <h2>Doanh thu theo địa điểm</h2>
              {[
                ['Ấn Độ', '100%'],
                ['Anh', '74%'],
                ['Mỹ', '60%'],
                ['Trung Quốc', '50%'],
              ].map(([name, width]) => (
                <div className="location-row" key={name}>
                  <span>{name}</span>
                  <div>
                    <i style={{ width }}></i>
                  </div>
                  <strong>{width}</strong>
                </div>
              ))}
            </article>
          </section>

          <section className="admin-lower-grid">
            <article className="admin-card admin-revenue-card">
              <h2>Thống kê doanh thu</h2>
              <div className="line-chart" aria-hidden="true"></div>
              <p className="admin-card-note">Doanh thu của tháng này</p>
            </article>

            <article className="admin-card">
              <h2>Hoạt động gần đây</h2>
              <div className="activity-list">
                <div>
                  <ShoppingCart aria-hidden="true" size={18} />
                  <span>Sản phẩm mới được bán</span>
                  <small>10 phút trước</small>
                </div>
                <div>
                  <Users aria-hidden="true" size={18} />
                  <span>Hỗ trợ khách hàng mới</span>
                  <small>25 phút trước</small>
                </div>
                <div>
                  <Bell aria-hidden="true" size={18} />
                  <span>Đơn hàng chờ xử lý</span>
                  <small>2 giờ trước</small>
                </div>
              </div>
            </article>
          </section>

          <section className="admin-card admin-table-card">
            <h2>Nhân sự nổi bật</h2>
            <div className="admin-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Trưởng nhóm</th>
                    <th>Dự án</th>
                    <th>Trạng thái</th>
                    <th>Tuần</th>
                    <th>Ngân sách</th>
                  </tr>
                </thead>
                <tbody>
                  {tableRows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell) => (
                        <td key={cell}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}

export default AdminDashboard
