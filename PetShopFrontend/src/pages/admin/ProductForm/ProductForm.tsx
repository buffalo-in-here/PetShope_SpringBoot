import { Link, Navigate, useParams } from 'react-router-dom'
import AdminFrame from '../../../layout/AdminFrame/AdminFrame'
import { categories, products } from '../../../data/shopData'
import { getAuthSession } from '../../../services/auth'
import './ProductForm.css'

function ProductForm() {
  const session = getAuthSession()
  const { id } = useParams()
  const product = products.find((item) => item.id === Number(id))
  const isEdit = Boolean(id)

  if (!session || session.role !== 'admin') {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <AdminFrame title={isEdit ? 'Sửa sản phẩm' : 'Thêm sản phẩm'} breadcrumb="Sản phẩm" hideHeader>
      <section className="admin-page-card product-form-page">
        <div className="admin-page-toolbar">
          <div>
            <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>{isEdit ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}</h2>
            <span style={{ fontSize: '13px', color: '#64748b' }}>Sản phẩm trong kho</span>
          </div>
        </div>
        <form className="admin-form-grid">
          <label>
            Tên sản phẩm
            <input className="form-control" defaultValue={product?.name} placeholder="Nhập tên sản phẩm" />
          </label>
          <label>
            Danh mục
            <select className="form-select" defaultValue={product?.category ?? categories[0]?.name}>
              {categories.map((category) => (
                <option key={category.id}>{category.name}</option>
              ))}
            </select>
          </label>
          <label>
            Giá gốc
            <input className="form-control" defaultValue={product?.price} placeholder="Ví dụ: 15.000.000 đ" />
          </label>
          <label>
            Giá khuyến mãi
            <input className="form-control" defaultValue={product?.salePrice} placeholder="Ví dụ: 12.000.000 đ" />
          </label>
          <label>
            Trạng thái
            <select className="form-select" defaultValue={product?.status ?? 'Đang bán'}>
              <option>Đang bán</option>
              <option>Tạm ẩn</option>
            </select>
          </label>
          <label>
            Ảnh sản phẩm
            <input className="form-control" defaultValue={product?.image} placeholder="/images/pet-house-login.jpg" />
          </label>
          <label className="admin-form-full">
            Mô tả
            <textarea className="form-control" defaultValue={product?.description} rows={5} />
          </label>
          <div className="admin-form-actions">
            <Link className="btn btn-outline-secondary" to="/admin/products">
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

export default ProductForm
