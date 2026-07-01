import { useParams } from 'react-router-dom'
import ClientShell from '../../../layout/ClientShell/ClientShell'
import { contacts } from '../../../data/shopData'
import './ContactSpringFormEdit.css'

function ContactSpringFormEdit() {
  const { id } = useParams()
  const contact = contacts.find((item) => item.id === Number(id)) ?? contacts[0]

  return (
    <ClientShell>
      <section className="contact-sf-edit-page">
        <div>
          <span>Sửa liên hệ Spring Form</span>
          <h1>Sửa liên hệ bằng form bind dữ liệu</h1>
          <p>
            Màn này tương ứng với `frontend/contact/contact-sf-edit.jsp`, mô phỏng dữ liệu đã được
            bind vào form trước khi lưu.
          </p>
        </div>

        <form className="contact-sf-edit-form">
          <label>
            Họ tên
            <input defaultValue={contact.name} />
          </label>
          <label>
            Email
            <input defaultValue={contact.email} type="email" />
          </label>
          <label>
            Số điện thoại
            <input defaultValue={contact.mobile} />
          </label>
          <label>
            Địa chỉ
            <input defaultValue={contact.address} />
          </label>
          <label className="contact-sf-edit-full">
            Nội dung
            <textarea defaultValue={contact.message} rows={5} />
          </label>
          <button className="btn btn-success" type="button">
            Lưu Spring Form
          </button>
        </form>
      </section>
    </ClientShell>
  )
}

export default ContactSpringFormEdit
