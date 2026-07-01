import { Link } from 'react-router-dom'
import ClientShell from '../../../layout/ClientShell/ClientShell'
import { products } from '../../../data/shopData'
import './Cart.css'

const cartItems = products.slice(0, 2)

function Cart() {
  return (
    <ClientShell>
      <section className="cart-page">
        <div className="cart-title">
          <span>Giỏ hàng</span>
          <h1>Sản phẩm bạn đang quan tâm</h1>
        </div>

        <div className="cart-grid">
          <div className="cart-list">
            {cartItems.map((product) => (
              <article className="cart-item" key={product.id}>
                <img src={product.image} alt={product.name} />
                <div>
                  <h2>{product.name}</h2>
                  <p>{product.category}</p>
                  <strong>{product.salePrice}</strong>
                </div>
                <input aria-label={`Số lượng ${product.name}`} defaultValue="1" min="1" type="number" />
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Tóm tắt đơn hàng</h2>
            <p>Tạm tính: 22.000.000 đ</p>
            <p>Vận chuyển: Miễn phí</p>
            <strong>Tổng cộng: 22.000.000 đ</strong>
            <Link className="btn btn-success" to="/contact">
              Tiến hành đặt hàng
            </Link>
          </aside>
        </div>
      </section>
    </ClientShell>
  )
}

export default Cart
