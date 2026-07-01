import ClientShell from '../../../layout/ClientShell/ClientShell'
import './ContactSpringForm.css'

function ContactSpringForm() {
  return (
    <ClientShell>
      <section className="contact-spring-page">
        <div>
          <span>Liên hệ Spring Form</span>
          <h1>Gửi liên hệ có đính kèm tập tin</h1>
          <p>
            Màn này tương ứng với `frontend/contact/contact-sf.jsp`, mô phỏng form có
            `modelAttribute` và upload nhiều tập tin.
          </p>
        </div>

        <form className="contact-spring-form">
          <label>
            Họ tên
            <input placeholder="Nhập họ tên" />
          </label>
          <label>
            Email
            <input placeholder="Nhập email" type="email" />
          </label>
          <label>
            Số điện thoại
            <input placeholder="Nhập số điện thoại" />
          </label>
          <label>
            Địa chỉ
            <input placeholder="Nhập địa chỉ" />
          </label>
          <label className="contact-spring-full">
            Nội dung
            <textarea placeholder="Nhập nội dung liên hệ" rows={5} />
          </label>
          <label className="contact-spring-full">
            Tập tin đính kèm
            <input multiple type="file" />
          </label>
          <button className="btn btn-success" type="button">
            Gửi Spring Form
          </button>
        </form>
      </section>
    </ClientShell>
  )
}

export default ContactSpringForm
