import ClientShell from '../../../layout/ClientShell/ClientShell'
import './About.css'

function About() {
  return (
    <ClientShell>
      <section className="about-page">
        <div>
          <span>Giới thiệu</span>
          <h1>PetShop chăm sóc từng bé thú cưng như thành viên gia đình</h1>
          <p>
            Trang này được chuyển từ giao diện JSP cũ sang React, giữ tinh thần cửa hàng thú cưng
            thân thiện nhưng tổ chức lại thành các khối nội dung rõ ràng hơn.
          </p>
        </div>
        <div className="about-card-grid">
          <article>
            <strong>8+</strong>
            <span>Năm kinh nghiệm</span>
          </article>
          <article>
            <strong>2.000+</strong>
            <span>Khách hàng tin tưởng</span>
          </article>
          <article>
            <strong>100%</strong>
            <span>Hồ sơ sức khỏe minh bạch</span>
          </article>
        </div>
      </section>
    </ClientShell>
  )
}

export default About
