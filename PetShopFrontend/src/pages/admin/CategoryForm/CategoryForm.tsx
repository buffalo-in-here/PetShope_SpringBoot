import { Link, Navigate, useParams } from 'react-router-dom'
import AdminFrame from '../../../layout/AdminFrame/AdminFrame'
import { categories } from '../../../data/shopData'
import { getAuthSession } from '../../../services/auth'
import './CategoryForm.css'

function CategoryForm() {
  const session = getAuthSession()
  const { id } = useParams()
  const category = categories.find((item) => item.id === Number(id))
  const isEdit = Boolean(id)

  if (!session || session.role !== 'admin') {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <AdminFrame title={isEdit ? 'Sửa danh mục' : 'Thêm danh mục'} breadcrumb="Danh mục sản phẩm" hideHeader>
      <section className="admin-page-card category-form-page">
        <div className="admin-page-toolbar">
          <div>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>{isEdit ? 'Sửa danh mục' : 'Thêm danh mục'}</h2>
            <span style={{ fontSize: '13px', color: '#64748b' }}>Danh mục sản phẩm</span>
          </div>
        </div>
        <form className="admin-form-grid">
          <label>
            Tên danh mục
            <input className="form-control" defaultValue={category?.name} placeholder="Nhập tên danh mục" />
          </label>
          <label>
            Trạng thái
            <select className="form-select" defaultValue={category?.status ?? 'Đang hiển thị'}>
              <option>Đang hiển thị</option>
              <option>Tạm ẩn</option>
            </select>
          </label>
          <label className="admin-form-full">
            Mô tả
            <textarea className="form-control" defaultValue={category?.description} rows={5} />
          </label>
          <div className="admin-form-actions">
            <Link className="btn btn-outline-secondary" to="/admin/categories">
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

export default CategoryForm
