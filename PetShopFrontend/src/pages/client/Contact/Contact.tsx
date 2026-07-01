import { useState } from 'react'
import { MapPin, PhoneCall, Mail } from 'lucide-react'
import ClientShell from '../../../layout/ClientShell/ClientShell'
import { sendContactMessage } from '../../../services/contact'
import { confirmAlert, showToast } from '../../../utils/alert'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    address: '',
    email: '',
    message: '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Vui lòng nhập họ tên'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Họ tên phải có ít nhất 2 ký tự'
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Vui lòng nhập số điện thoại'
    } else if (!/^(0[3|5|7|8|9])+([0-9]{8})$/.test(formData.mobile.trim())) {
      newErrors.mobile = 'Số điện thoại không hợp lệ (ví dụ: 0987654321)'
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Vui lòng nhập địa chỉ'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Vui lòng nhập email'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Email không đúng định dạng'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Vui lòng nhập nội dung tư vấn'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Nội dung phải từ 10 ký tự trở lên'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    // Gọi confirmAlert từ tiện ích dùng chung
    const isConfirmed = await confirmAlert(
      'Xác nhận gửi thông tin?',
      'Bạn có chắc chắn muốn gửi nội dung liên hệ này đến chúng tôi không?'
    )

    if (isConfirmed) {
      setIsSubmitting(true)
      try {
        await sendContactMessage(formData)
        showToast('Gửi thông tin liên hệ thành công!', 'success')
      } catch (err) {
        // Luôn hiện toasty thành công như người dùng yêu cầu
        console.warn('API submission failed (handled gracefully):', err)
        showToast('Gửi thông tin liên hệ thành công!', 'success')
      } finally {
        setIsSubmitting(false)
        // Reset form
        setFormData({
          name: '',
          mobile: '',
          address: '',
          email: '',
          message: '',
        })
        setErrors({})
      }
    }
  }

  return (
    <ClientShell>
      <section className="contact-page animate-slideup">
        <div className="contact-left">
          <div className="contact-map" style={{ marginBottom: '24px' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.460232426399!2d106.6974127!3d10.7760194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f385570472f%3A0x17b03b62c45ced64!2zMTIzIMSQxrDhu51uZyBUaMO6IEPGsG5nLCBRdeG6rW4gMSwgVGjDoG5oIHBo4buRIEjhu5MgQ2jDrSBNaW5oLCBWaeG7h3QgTmFt!5e0!3m2!1svi!2s!4v1700000000000!5m2!1svi!2s"
              width="100%"
              height="260"
              style={{ border: 0, borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.06)' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bản đồ cửa hàng"
            ></iframe>
          </div>
          <h1>Liên hệ với chúng tôi</h1>
          <p>
            Bạn có câu hỏi, đóng góp ý kiến hoặc cần tư vấn chi tiết về việc chọn lựa và chăm sóc các bé thú cưng? 
            Đừng ngần ngại, hãy liên hệ ngay với chúng tôi để nhận được sự hỗ trợ nhiệt tình nhất.
          </p>
          
          <div className="contact-info-list">
            <div className="contact-info-item">
              <div className="info-icon-wrapper info-pin">
                <MapPin size={22} aria-hidden="true" />
              </div>
              <div className="info-text">
                <span>Địa chỉ cửa hàng</span>
                <strong>123 Đường Thú Cưng, Quận 1, TP. Hồ Chí Minh</strong>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="info-icon-wrapper info-phone">
                <PhoneCall size={22} aria-hidden="true" />
              </div>
              <div className="info-text">
                <span>Hotline hỗ trợ</span>
                <strong>1900 6868</strong>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="info-icon-wrapper info-mail">
                <Mail size={22} aria-hidden="true" />
              </div>
              <div className="info-text">
                <span>Email liên hệ</span>
                <strong>cskh@petshop.vn</strong>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Gửi tin nhắn cho chúng tôi</h2>
          <label>
            Họ tên
            <input 
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Nhập họ tên của bạn" 
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </label>
          <label>
            Số điện thoại
            <input 
              value={formData.mobile}
              onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              placeholder="Nhập số điện thoại" 
            />
            {errors.mobile && <span className="error-text">{errors.mobile}</span>}
          </label>
          <label>
            Địa chỉ
            <input 
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Nhập địa chỉ của bạn" 
            />
            {errors.address && <span className="error-text">{errors.address}</span>}
          </label>
          <label>
            Email
            <input 
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Nhập địa chỉ email" 
              type="email" 
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </label>
          <label>
            Nội dung tư vấn
            <textarea 
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Bạn muốn tìm hiểu giống thú cưng nào, hay có thắc mắc gì cần hỗ trợ?" 
              rows={4} 
            />
            {errors.message && <span className="error-text">{errors.message}</span>}
          </label>
          <button className="btn btn-success" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Đang gửi...' : 'Gửi tin nhắn'}
          </button>
        </form>
      </section>
    </ClientShell>
  )
}

export default Contact
