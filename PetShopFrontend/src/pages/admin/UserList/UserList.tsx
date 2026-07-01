import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import AdminFrame from '../../../layout/AdminFrame/AdminFrame'
import Paging from '../../../layout/Paging/Paging'
import { adminDeleteUser, adminListUsers } from '../../../services/admin'
import { getAuthSession } from '../../../services/auth'
import type { UserResponse } from '../../../services/types'
import './UserList.css'

function UserList() {
  const session = getAuthSession()
  const [users, setUsers] = useState<UserResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Search & Pagination states
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState(2) // 2: All, 1: Active, 0: Locked
  const [searchKeyword, setSearchKeyword] = useState('')
  const [statusFilter, setStatusFilter] = useState(2)

  const load = (p = page) => {
    setLoading(true)
    adminListUsers(p)
      .then((pageData) => {
        setUsers(pageData.content)
        setTotalPages(pageData.totalPages)
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Không tải được người dùng.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    if (session && session.role === 'admin') {
      load(1)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleDelete = async (id: number) => {
    if (!window.confirm('Khóa người dùng này?')) {
      return
    }
    try {
      await adminDeleteUser(id)
      load(page)
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Xóa thất bại.')
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchKeyword(keyword)
    setStatusFilter(status)
  }

  if (!session || session.role !== 'admin') {
    return <Navigate to="/admin/login" replace />
  }

  // Filter user list locally
  const displayUsers = users.filter((u) => {
    const matchesKeyword = (u.username?.toLowerCase() || '').includes(searchKeyword.toLowerCase()) ||
      (u.name?.toLowerCase() || '').includes(searchKeyword.toLowerCase()) ||
      (u.email?.toLowerCase() || '').includes(searchKeyword.toLowerCase())
    const matchesStatus = statusFilter === 2 ? true : (statusFilter === 1 ? u.status === true : u.status === false)
    return matchesKeyword && matchesStatus
  })

  return (
    <AdminFrame title="Quản lý người dùng" breadcrumb="Người dùng" hideHeader>
      <section className="admin-page-card user-list-page">
        <div className="admin-page-toolbar">
          <div>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>Quản lý người dùng</h2>
            <span style={{ fontSize: '13px', color: '#64748b' }}>Tài khoản hệ thống</span>
          </div>
          <Link className="btn btn-primary" to="/admin/users/add">
            Thêm người dùng
          </Link>
        </div>

        {/* Filter Bar */}
        <form onSubmit={handleSearch} className="admin-filter-bar">
          <input
            type="text"
            className="form-control"
            placeholder="Tìm theo tài khoản, họ tên, email..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            style={{ flex: 3 }}
          />
          <select
            className="form-select"
            value={status}
            onChange={(e) => setStatus(Number(e.target.value))}
            style={{ flex: 1 }}
          >
            <option value={2}>Tất cả trạng thái</option>
            <option value={1}>Hoạt động</option>
            <option value={0}>Tạm khóa</option>
          </select>
          <button
            type="submit"
            className="btn btn-primary"
          >
            Tìm kiếm
          </button>
        </form>

        {loading ? <p>Đang tải...</p> : null}
        {error ? <p className="text-danger">{error}</p> : null}

        {!loading && (
          <div className="admin-page-table-wrap">
            <table className="admin-page-table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Tài khoản</th>
                  <th>Họ tên</th>
                  <th>Email</th>
                  <th>Vai trò</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {displayUsers.map((user, index) => (
                  <tr key={user.id}>
                    <td>{(page - 1) * 5 + index + 1}</td>
                    <td>{user.username}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.roles.join(', ')}</td>
                    <td>
                      <span className={`admin-status-pill ${user.status ? 'status-active' : 'status-inactive'}`}>
                        {user.status ? 'Hoạt động' : 'Tạm khóa'}
                      </span>
                    </td>
                    <td>
                      <Link to={`/admin/users/edit/${user.id}`} style={{ marginRight: '12px', color: '#10b981' }} title="Sửa">
                        <i className="fa-solid fa-pen-to-square"></i>
                      </Link>
                      <button type="button" className="link-button" onClick={() => handleDelete(user.id)} style={{ color: '#ef4444' }} title="Xóa">
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
                {displayUsers.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', color: '#94a3b8', padding: '32px 0' }}>
                      Không tìm thấy người dùng nào.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center' }}>
            <Paging
              currentPage={page}
              totalPages={totalPages}
              onPageChange={(p) => {
                setPage(p)
                load(p)
              }}
            />
          </div>
        )}
      </section>
    </AdminFrame>
  )
}

export default UserList
