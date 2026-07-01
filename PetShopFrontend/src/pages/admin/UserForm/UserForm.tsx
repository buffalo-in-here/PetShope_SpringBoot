import { Link, Navigate, useParams } from 'react-router-dom'
import AdminFrame from '../../../layout/AdminFrame/AdminFrame'
import { users } from '../../../data/shopData'
import { getAuthSession } from '../../../services/auth'
import './UserForm.css'

function UserForm() {
  const session = getAuthSession()
  const { id } = useParams()
  const user = users.find((item) => item.id === Number(id))
  const isEdit = Boolean(id)

  if (!session || session.role !== 'admin') {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <AdminFrame title={isEdit ? 'Sửa người dùng' : 'Thêm người dùng'} breadcrumb="Người dùng" hideHeader>
      <section className="admin-page-card user-form-page">
        <div className="admin-page-toolbar">
          <div>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>{isEdit ? 'Sửa người dùng' : 'Thêm người dùng'}</h2>
            <span style={{ fontSize: '13px', color: '#64748b' }}>Tài khoản hệ thống</span>
          </div>
        </div>
        <form className="admin-form-grid">
          <label>
            Tài khoản
            <input className="form-control" defaultValue={user?.username} placeholder="Nhập tài khoản" />
          </label>
          <label>
            Họ tên
            <input className="form-control" defaultValue={user?.name} placeholder="Nhập họ tên" />
          </label>
          <label>
            Email
            <input className="form-control" defaultValue={user?.email} placeholder="Nhập email" />
          </label>
          <label>
            Vai trò
            <select className="form-select" defaultValue={user?.role ?? 'ROLE_USER'}>
              <option>ROLE_ADMIN</option>
              <option>ROLE_STAFF</option>
              <option>ROLE_USER</option>
            </select>
          </label>
          <label>
            Trạng thái
            <select className="form-select" defaultValue={user?.status ?? 'Hoạt động'}>
              <option>Hoạt động</option>
              <option>Tạm khóa</option>
            </select>
          </label>
          <label>
            Mật khẩu
            <input className="form-control" type="password" placeholder="Để trống nếu không đổi" />
          </label>
          <div className="admin-form-actions">
            <Link className="btn btn-outline-secondary" to="/admin/users">
              Quay lại
            </Link>
            <button className="btn btn-primary" type="button">
              Lưu thông tin
            </button>
          </div>
        </form>
      </section>
    </AdminFrame>
  )
}

export default UserForm
