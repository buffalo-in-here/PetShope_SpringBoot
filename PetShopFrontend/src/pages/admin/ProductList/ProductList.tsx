import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import AdminFrame from '../../../layout/AdminFrame/AdminFrame'
import Paging from '../../../layout/Paging/Paging'
import { adminDeleteProduct, adminListProducts, adminListCategories } from '../../../services/admin'
import { formatVnd, imageUrl } from '../../../services/api'
import { getAuthSession } from '../../../services/auth'
import type { ProductResponse, CategoryResponse } from '../../../services/types'
import './ProductList.css'

function ProductList() {
  const session = getAuthSession()
  const [products, setProducts] = useState<ProductResponse[]>([])
  const [categories, setCategories] = useState<CategoryResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Search & Filter & Pagination states
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [keyword, setKeyword] = useState('')
  const [categoryId, setCategoryId] = useState(0)
  const [status, setStatus] = useState(2) // 2: All, 1: Active, 0: Hidden

  const load = (p = page, kw = keyword, catId = categoryId, stat = status) => {
    setLoading(true)
    adminListProducts({ page: p, keyword: kw, categoryId: catId || undefined, status: stat })
      .then((pageData) => {
        setProducts(pageData.content)
        setTotalPages(pageData.totalPages)
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Không tải được sản phẩm.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    if (session && session.role === 'admin') {
      // Load categories for filter dropdown
      adminListCategories(1)
        .then((res) => setCategories(res.content))
        .catch(console.error)

      load(1, '', 0, 2)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleDelete = async (id: number) => {
    if (!window.confirm('Ẩn sản phẩm này?')) {
      return
    }
    try {
      await adminDeleteProduct(id)
      load(page, keyword, categoryId, status)
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Xóa thất bại.')
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setPage(1)
    load(1, keyword, categoryId, status)
  }

  if (!session || session.role !== 'admin') {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <AdminFrame title="Quản lý sản phẩm" breadcrumb="Sản phẩm" hideHeader>
      <section className="admin-page-card product-list-page">
        <div className="admin-page-toolbar">
          <div>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>Quản lý sản phẩm</h2>
            <span style={{ fontSize: '13px', color: '#64748b' }}>Sản phẩm trong kho</span>
          </div>
          <Link className="btn btn-primary" to="/admin/products/add">
            Thêm sản phẩm
          </Link>
        </div>

        {/* Filter / Search bar */}
        <form onSubmit={handleSearch} className="admin-filter-bar">
          <input
            type="text"
            className="form-control"
            placeholder="Tìm kiếm theo tên sản phẩm..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <select
            className="form-select"
            value={categoryId}
            onChange={(e) => {
              const catId = Number(e.target.value)
              setCategoryId(catId)
              setPage(1)
              load(1, keyword, catId, status)
            }}
          >
            <option value={0}>Tất cả danh mục</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            className="form-select"
            value={status}
            onChange={(e) => {
              const stat = Number(e.target.value)
              setStatus(stat)
              setPage(1)
              load(1, keyword, categoryId, stat)
            }}
          >
            <option value={2}>Tất cả trạng thái</option>
            <option value={1}>Đang bán</option>
            <option value={0}>Tạm ẩn</option>
          </select>
          <button type="submit" className="btn btn-primary">Tìm kiếm</button>
        </form>

        {loading ? <p>Đang tải...</p> : null}
        {error ? <p className="text-danger">{error}</p> : null}

        {!loading && (
          <div className="admin-page-table-wrap">
            <table className="admin-page-table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Ảnh</th>
                  <th>Tên sản phẩm</th>
                  <th>Danh mục</th>
                  <th>Giá bán</th>
                  <th>Khuyến mãi</th>
                  <th>Trạng thái</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, index) => (
                  <tr key={product.id}>
                    <td>{(page - 1) * 5 + index + 1}</td>
                    <td>
                      <img src={imageUrl(product.avatar)} alt={product.name} />
                    </td>
                    <td>{product.name}</td>
                    <td>{product.categoryName}</td>
                    <td>{formatVnd(product.price)}</td>
                    <td>{formatVnd(product.salePrice)}</td>
                    <td>
                      <span className={`admin-status-pill ${product.status ? 'status-active' : 'status-inactive'}`}>
                        {product.status ? 'Đang bán' : 'Tạm ẩn'}
                      </span>
                    </td>
                    <td>
                      <Link to={`/admin/products/edit/${product.id}`} style={{ marginRight: '12px', color: '#10b981' }} title="Sửa">
                        <i className="fa-solid fa-pen-to-square"></i>
                      </Link>
                      <button type="button" className="link-button" onClick={() => handleDelete(product.id)} style={{ color: '#ef4444' }} title="Xóa">
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', color: '#94a3b8', padding: '32px 0' }}>
                      Không tìm thấy sản phẩm nào.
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
                load(p, keyword, categoryId, status)
              }}
            />
          </div>
        )}
      </section>
    </AdminFrame>
  )
}

export default ProductList
