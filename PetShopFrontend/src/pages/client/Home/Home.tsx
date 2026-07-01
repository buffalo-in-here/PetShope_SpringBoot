import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, Sparkles, Truck } from 'lucide-react'
import ClientShell from '../../../layout/ClientShell/ClientShell'
import { fetchProducts } from '../../../services/catalog'
import { formatVnd, imageUrl } from '../../../services/api'
import type { ProductResponse } from '../../../services/types'
import './Home.css'

function Home() {
  const [products, setProducts] = useState<ProductResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchProducts({ page: 1 })
      .then((page) => setProducts(page.content))
      .catch((err) => setError(err instanceof Error ? err.message : 'Không tải được sản phẩm.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <ClientShell>
      <section className="home-hero animate-slideup">
        <div>
          <span className="home-eyebrow">
            <span className="eyebrow-dot"></span>
            PetShop yêu thương
          </span>
          <h1>Chọn người bạn nhỏ thật khỏe mạnh cho gia đình bạn</h1>
          <p>
            Đồng hành cùng bạn trong việc tìm kiếm và chăm sóc những chú cún, chú mèo thuần chủng đáng yêu, khỏe mạnh và tràn đầy năng lượng nhất.
          </p>
          <div className="home-hero-actions">
            <a className="btn btn-success" href="#products">
              Xem sản phẩm
            </a>
            <Link className="btn btn-outline-success" to="/contact">
              Tư vấn ngay
            </Link>
          </div>
        </div>
        <img className="animate-float" src="/images/pet-house-login.jpg" alt="Thú cưng tại PetShop" />
      </section>

      <section className="home-benefits animate-slideup" aria-label="Lợi ích mua hàng">
        <article>
          <div className="benefit-icon-wrapper benefit-shield">
            <ShieldCheck aria-hidden="true" size={24} />
          </div>
          <strong>Bảo hành sức khỏe</strong>
          <span>Cam kết hồ sơ tiêm phòng minh bạch.</span>
        </article>
        <article>
          <div className="benefit-icon-wrapper benefit-truck">
            <Truck aria-hidden="true" size={24} />
          </div>
          <strong>Giao tận nhà</strong>
          <span>Hỗ trợ vận chuyển an toàn trong nội thành.</span>
        </article>
        <article>
          <div className="benefit-icon-wrapper benefit-sparkles">
            <Sparkles aria-hidden="true" size={24} />
          </div>
          <strong>Tư vấn chăm sóc</strong>
          <span>Đồng hành sau bán để thú cưng thích nghi tốt.</span>
        </article>
      </section>

      <section className="home-products animate-slideup" id="products">
        <div className="home-section-title">
          <span>Sản phẩm nổi bật</span>
          <h2>Những bé đang chờ về nhà mới</h2>
        </div>
        {loading ? <p className="home-loading-text">Đang tải sản phẩm...</p> : null}
        {error ? <p className="text-danger">{error}</p> : null}
        <div className="home-product-grid">
          {products.map((product) => (
            <article className="home-product-card" key={product.id}>
              <div className="card-image-wrap">
                <img src={imageUrl(product.avatar)} alt={product.name} />
                {product.isHot && <span className="hot-badge animate-pulsetag">Hot</span>}
              </div>
              <div className="card-content">
                <span className="card-category">{product.categoryName}</span>
                <h3>{product.name}</h3>
                <p className="card-desc">{product.shortDescription}</p>
                <div className="card-footer-row">
                  <strong className="card-price">{formatVnd(product.salePrice)}</strong>
                  <Link to={`/products/${product.id}`} className="card-btn">
                    Chi tiết
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </ClientShell>
  )
}

export default Home
