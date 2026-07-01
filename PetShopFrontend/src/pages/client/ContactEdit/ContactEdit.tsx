import { useState } from 'react'
import { useParams } from 'react-router-dom'
import ClientShell from '../../../layout/ClientShell/ClientShell'
import { contacts } from '../../../data/shopData'
import './ContactEdit.css'

function ContactEdit() {
  const { id } = useParams()
  const contact = contacts.find((item) => item.id === Number(id)) ?? contacts[0]
  const [notification, setNotification] = useState('Chưa lưu thay đổi')

  return (
    <ClientShell>
      <section className="contact-edit-page">
        <div>
          <span>Chỉnh sửa liên hệ</span>
          <h1>Sửa liên hệ bằng luồng Ajax</h1>
          <p>
            Màn này tương ứng với `frontend/contact/contact-edit.jsp`, mô phỏng nút lưu bằng Ajax và
            hiển thị thông báo ngay trên trang.
          </p>
          <strong className="contact-edit-notice">{notification}</strong>
        </div>

        <form className="contact-edit-form">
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
          <label className="contact-edit-full">
            Nội dung
            <textarea defaultValue={contact.message} rows={5} />
          </label>
          <button
            className="btn btn-success"
            type="button"
            onClick={() => setNotification('Đã mô phỏng lưu liên hệ bằng Ajax thành công')}
          >
            Lưu chỉnh sửa Ajax
          </button>
        </form>
      </section>
    </ClientShell>
  )
}

export default ContactEdit
