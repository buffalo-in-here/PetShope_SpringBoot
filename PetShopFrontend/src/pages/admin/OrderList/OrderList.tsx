import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import AdminFrame from '../../../layout/AdminFrame/AdminFrame'
import Paging from '../../../layout/Paging/Paging'
import { adminDeleteOrder, adminListOrders } from '../../../services/admin'
import { formatVnd } from '../../../services/api'
import { getAuthSession } from '../../../services/auth'
import type { SaleOrderResponse } from '../../../services/types'
import './OrderList.css'

function formatDate(value: string | null): string {
  if (!value) {
    return ''
  }
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('vi-VN')
}

function OrderList() {
  const session = getAuthSession()
  const [orders, setOrders] = useState<SaleOrderResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Search & Pagination states
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [keyword, setKeyword] = useState('')
  const [searchKeyword, setSearchKeyword] = useState('')

  const load = (p = page) => {
    setLoading(true)
    adminListOrders(p)
      .then((pageData) => {
        setOrders(pageData.content)
        setTotalPages(pageData.totalPages)
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Không tải được đơn hàng.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    if (session && session.role === 'admin') {
      load(1)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleDelete = async (id: number) => {
    if (!window.confirm('Xóa đơn hàng này?')) {
      return
    }
    try {
      await adminDeleteOrder(id)
      load(page)
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Xóa thất bại.')
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchKeyword(keyword)
  }

  if (!session || session.role !== 'admin') {
    return <Navigate to="/admin/login" replace />
  }

  // Filter orders locally
  const displayOrders = orders.filter((o) => {
    const matchesKeyword = (o.code?.toLowerCase() || '').includes(searchKeyword.toLowerCase()) ||
      (o.customerName?.toLowerCase() || '').includes(searchKeyword.toLowerCase()) ||
      (o.customerMobile?.toLowerCase() || '').includes(searchKeyword.toLowerCase())
    return matchesKeyword
  })

  return (
    <AdminFrame title="Quản lý đơn hàng" breadcrumb="Đơn hàng" hideHeader>
      <section className="admin-page-card order-list-page">
        <div className="admin-page-toolbar">
          <div>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>Quản lý đơn hàng</h2>
            <span style={{ fontSize: '13px', color: '#64748b' }}>Đơn hàng từ khách hàng</span>
          </div>
        </div>

        {/* Filter Bar */}
        <form onSubmit={handleSearch} className="admin-filter-bar">
          <input
            type="text"
            className="form-control"
            placeholder="Tìm theo mã đơn, khách hàng, số điện thoại..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            style={{ flex: 1 }}
          />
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
                  <th>Mã đơn</th>
                  <th>Khách hàng</th>
                  <th>Số điện thoại</th>
                  <th>Tổng tiền</th>
                  <th>Ngày tạo</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {displayOrders.map((order, index) => (
                  <tr key={order.id}>
                    <td>{(page - 1) * 5 + index + 1}</td>
                    <td>{order.code}</td>
                    <td>{order.customerName}</td>
                    <td>{order.customerMobile}</td>
                    <td>{formatVnd(order.total)}</td>
                    <td>{formatDate(order.createDate)}</td>
                    <td>
                      <button type="button" className="link-button" onClick={() => handleDelete(order.id)} style={{ color: '#ef4444' }} title="Xóa">
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
                {displayOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', color: '#94a3b8', padding: '32px 0' }}>
                      Không tìm thấy đơn hàng nào.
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

export default OrderList
