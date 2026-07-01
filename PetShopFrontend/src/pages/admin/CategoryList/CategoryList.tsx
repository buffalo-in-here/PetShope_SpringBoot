import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import AdminFrame from '../../../layout/AdminFrame/AdminFrame'
import Paging from '../../../layout/Paging/Paging'
import { adminDeleteCategory, adminListCategories } from '../../../services/admin'
import { getAuthSession } from '../../../services/auth'
import type { CategoryResponse } from '../../../services/types'
import './CategoryList.css'

function CategoryList() {
  const session = getAuthSession()
  const [categories, setCategories] = useState<CategoryResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Search & Pagination states
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState(2) // 2: All, 1: Active, 0: Hidden
  const [searchKeyword, setSearchKeyword] = useState('')
  const [statusFilter, setStatusFilter] = useState(2)

  const load = (p = page) => {
    setLoading(true)
    adminListCategories(p)
      .then((pageData) => {
        setCategories(pageData.content)
        setTotalPages(pageData.totalPages)
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Không tải được danh mục.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    if (session && session.role === 'admin') {
      load(1)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleDelete = async (id: number) => {
    if (!window.confirm('Ẩn danh mục này?')) {
      return
    }
    try {
      await adminDeleteCategory(id)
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

  // Filter category list on client side
  const displayCategories = categories.filter((c) => {
    const matchesKeyword = c.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      (c.description && c.description.toLowerCase().includes(searchKeyword.toLowerCase()))
    const matchesStatus = statusFilter === 2 ? true : (statusFilter === 1 ? c.status === true : c.status === false)
    return matchesKeyword && matchesStatus
  })

  return (
    <AdminFrame title="Quản lý danh mục" breadcrumb="Danh mục sản phẩm" hideHeader>
      <section className="admin-page-card category-list-page">
        <div className="admin-page-toolbar">
          <div>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>Quản lý danh mục</h2>
            <span style={{ fontSize: '13px', color: '#64748b' }}>Danh mục sản phẩm</span>
          </div>
          <Link className="btn btn-primary" to="/admin/categories/add">
            Thêm danh mục
          </Link>
        </div>

        {/* Filter Bar */}
        <form onSubmit={handleSearch} className="admin-filter-bar">
          <input
            type="text"
            className="form-control"
            placeholder="Tìm kiếm danh mục..."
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
            <option value={1}>Đang hiển thị</option>
            <option value={0}>Tạm ẩn</option>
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
                  <th>ID</th>
                  <th>Tên danh mục</th>
                  <th>Mô tả</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {displayCategories.map((category) => (
                  <tr key={category.id}>
                    <td>{category.id}</td>
                    <td>{category.name}</td>
                    <td>{category.description}</td>
                    <td>
                      <span className={`admin-status-pill ${category.status ? 'status-active' : 'status-inactive'}`}>
                        {category.status ? 'Đang hiển thị' : 'Tạm ẩn'}
                      </span>
                    </td>
                    <td>
                      <Link to={`/admin/categories/edit/${category.id}`} style={{ marginRight: '12px', color: '#10b981' }} title="Sửa">
                        <i className="fa-solid fa-pen-to-square"></i>
                      </Link>
                      <button type="button" className="link-button" onClick={() => handleDelete(category.id)} style={{ color: '#ef4444' }} title="Xóa">
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
                {displayCategories.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', color: '#94a3b8', padding: '32px 0' }}>
                      Không tìm thấy danh mục nào.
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

export default CategoryList
