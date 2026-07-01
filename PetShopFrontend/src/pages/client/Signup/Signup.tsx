import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Col, Form, Row } from 'react-bootstrap'
import { Home, Mail, MapPin, Phone, UserPlus } from 'lucide-react'
import { register } from '../../../services/auth'
import './Signup.css'

type SignupForm = {
  username: string
  password: string
  name: string
  email: string
  mobile: string
  address: string
}

type SignupErrors = Partial<Record<keyof SignupForm, string>>

const initialForm: SignupForm = {
  username: '',
  password: '',
  name: '',
  email: '',
  mobile: '',
  address: '',
}

function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState<SignupErrors>({})
  const [formError, setFormError] = useState('')

  const updateField = (field: keyof SignupForm, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  const validate = () => {
    const nextErrors: SignupErrors = {}

    if (!form.username.trim()) {
      nextErrors.username = 'Vui lòng nhập tên đăng nhập.'
    }

    if (form.password.length < 4) {
      nextErrors.password = 'Mật khẩu phải có ít nhất 4 ký tự.'
    }

    if (!form.name.trim()) {
      nextErrors.name = 'Vui lòng nhập họ tên.'
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = 'Vui lòng nhập email hợp lệ.'
    }

    if (!/^[0-9]{9,11}$/.test(form.mobile)) {
      nextErrors.mobile = 'Số điện thoại cần có 9-11 chữ số.'
    }

    if (!form.address.trim()) {
      nextErrors.address = 'Vui lòng nhập địa chỉ.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError('')

    if (!validate()) {
      return
    }

    try {
      await register({
        username: form.username.trim(),
        password: form.password,
        name: form.name.trim(),
        email: form.email.trim(),
        mobile: form.mobile.trim(),
        address: form.address.trim(),
      })
      navigate('/')
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Đăng ký thất bại.')
    }
  }

  return (
    <main className="signup-page">
      <section className="signup-panel">
        <div className="signup-content">
          <p className="signup-eyebrow">Tạo tài khoản</p>
          <h1>Đăng ký</h1>

          {formError ? <div className="alert alert-danger py-2">{formError}</div> : null}

          <Form className="signup-form" noValidate onSubmit={handleSubmit}>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group controlId="signup-username">
                  <Form.Label>Tên đăng nhập</Form.Label>
                  <Form.Control
                    value={form.username}
                    onChange={(event) => updateField('username', event.target.value)}
                    isInvalid={Boolean(errors.username)}
                  />
                  <Form.Control.Feedback type="invalid">{errors.username}</Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="signup-password">
                  <Form.Label>Mật khẩu</Form.Label>
                  <Form.Control
                    type="password"
                    value={form.password}
                    onChange={(event) => updateField('password', event.target.value)}
                    isInvalid={Boolean(errors.password)}
                  />
                  <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group controlId="signup-name">
              <Form.Label>Họ tên</Form.Label>
              <div className="signup-input-icon">
                <UserPlus aria-hidden="true" size={18} />
                <Form.Control
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  isInvalid={Boolean(errors.name)}
                />
                <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
              </div>
            </Form.Group>

            <Form.Group controlId="signup-email">
              <Form.Label>Email</Form.Label>
              <div className="signup-input-icon">
                <Mail aria-hidden="true" size={18} />
                <Form.Control
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  isInvalid={Boolean(errors.email)}
                />
                <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
              </div>
            </Form.Group>

            <Form.Group controlId="signup-mobile">
              <Form.Label>Số điện thoại</Form.Label>
              <div className="signup-input-icon">
                <Phone aria-hidden="true" size={18} />
                <Form.Control
                  value={form.mobile}
                  onChange={(event) => updateField('mobile', event.target.value)}
                  isInvalid={Boolean(errors.mobile)}
                />
                <Form.Control.Feedback type="invalid">{errors.mobile}</Form.Control.Feedback>
              </div>
            </Form.Group>

            <Form.Group controlId="signup-address">
              <Form.Label>Địa chỉ</Form.Label>
              <div className="signup-input-icon">
                <MapPin aria-hidden="true" size={18} />
                <Form.Control
                  value={form.address}
                  onChange={(event) => updateField('address', event.target.value)}
                  isInvalid={Boolean(errors.address)}
                />
                <Form.Control.Feedback type="invalid">{errors.address}</Form.Control.Feedback>
              </div>
            </Form.Group>

            <div className="signup-actions">
              <Button className="signup-submit" type="submit">
                Đăng ký
              </Button>
              <Link to="/login" className="btn btn-outline-secondary">
                Quay lại đăng nhập
              </Link>
            </div>
          </Form>
        </div>

        <aside className="signup-aside">
          <Home aria-hidden="true" size={42} />
          <h2>PetShop</h2>
          <p>Màn đăng ký được tách từ luồng JSP cũ sang React.</p>
        </aside>
      </section>
    </main>
  )
}

export default Signup
