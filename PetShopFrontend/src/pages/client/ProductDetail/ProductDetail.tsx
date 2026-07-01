import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ClientShell from '../../../layout/ClientShell/ClientShell'
import { fetchProductDetail } from '../../../services/catalog'
import { formatVnd, imageUrl } from '../../../services/api'
import type { ProductDetailResponse } from '../../../services/types'
import './ProductDetail.css'

function ProductDetail() {
  const { id } = useParams()
  const [data, setData] = useState<ProductDetailResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const productId = Number(id)
    if (!productId) {
      setError('Sản phẩm không hợp lệ.')
      setLoading(false)
      return
    }
    setLoading(true)
    fetchProductDetail(productId)
      .then((detail) => setData(detail))
      .catch((err) => setError(err instanceof Error ? err.message : 'Không tải được sản phẩm.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <ClientShell>
        <p className="product-detail-loading">Đang tải sản phẩm...</p>
      </ClientShell>
    )
  }

  if (error || !data) {
    return (
      <ClientShell>
        <p className="text-danger">{error || 'Không tìm thấy sản phẩm.'}</p>
        <Link to="/">Về trang chủ</Link>
      </ClientShell>
    )
  }

  const product = data.product

  return (
    <ClientShell>
      <section className="product-detail-page animate-slideup">
        <img src={imageUrl(product.avatar)} alt={product.name} />
        <div>
          <span className="detail-category">{product.categoryName}</span>
          <h1>{product.name}</h1>
          <p className="detail-desc">{product.shortDescription}</p>
          <div className="product-detail-price">
            <strong>{formatVnd(product.salePrice)}</strong>
            <del>{formatVnd(product.price)}</del>
          </div>
          <ul className="detail-checklist">
            <li>Đã kiểm tra sức khỏe trước khi bàn giao.</li>
            <li>Hỗ trợ tư vấn chăm sóc trong 30 ngày đầu.</li>
            <li>Có thể đặt cọc và nhận thú cưng tại cửa hàng.</li>
          </ul>
          <div className="product-detail-actions">
            <Link className="btn btn-success" to="/cart">
              Thêm vào giỏ hàng
            </Link>
            <Link className="btn btn-outline-success" to="/contact">
              Hỏi tư vấn
            </Link>
          </div>
        </div>
      </section>

      {data.reviews.length > 0 ? (
        <section className="product-detail-reviews animate-slideup">
          <h2>Đánh giá ({product.reviewCount ?? data.reviews.length})</h2>
          <div className="reviews-list">
            {data.reviews.map((review) => (
              <article key={review.id} className="product-detail-review">
                <div className="review-header">
                  <strong>{review.userName ?? 'Khách'}</strong>
                  <span className="review-stars">{'★'.repeat(review.rating)}{'☆'.repeat(Math.max(0, 5 - review.rating))}</span>
                </div>
                <p>{review.comment}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {data.relatedProducts.length > 0 ? (
        <section className="product-detail-related animate-slideup">
          <h2>Sản phẩm cùng danh mục</h2>
          <div className="home-product-grid">
            {data.relatedProducts.map((related) => (
              <article className="home-product-card" key={related.id}>
                <img src={imageUrl(related.avatar)} alt={related.name} />
                <div>
                  <h3>{related.name}</h3>
                  <strong>{formatVnd(related.salePrice)}</strong>
                  <Link to={`/products/${related.id}`}>Xem chi tiết</Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </ClientShell>
  )
}

export default ProductDetail
