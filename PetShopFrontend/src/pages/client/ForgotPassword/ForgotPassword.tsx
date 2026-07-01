import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Button, Form } from 'react-bootstrap'
import { MailCheck } from 'lucide-react'
import './ForgotPassword.css'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(false)

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Vui lòng nhập email hợp lệ.')
      return
    }

    setError('')
    setSubmitted(true)
  }

  return (
    <main className="forgot-page">
      <section className="forgot-card">
        <span className="forgot-icon">
          <MailCheck aria-hidden="true" size={30} />
        </span>
        <p className="forgot-eyebrow">Khôi phục tài khoản</p>
        <h1>Quên mật khẩu?</h1>

        {submitted ? (
          <div className="forgot-success">Hướng dẫn đặt lại mật khẩu đã được chuẩn bị cho email này.</div>
        ) : null}

        <Form className="forgot-form" noValidate onSubmit={handleSubmit}>
          <Form.Group controlId="forgot-email">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="ban@example.com"
              isInvalid={Boolean(error)}
            />
            <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
          </Form.Group>

          <Button className="forgot-submit" type="submit">
            Gửi liên kết đặt lại
          </Button>
        </Form>

        <div className="forgot-links">
          <Link to="/login">Đăng nhập khách hàng</Link>
          <Link to="/admin/login">Đăng nhập quản trị</Link>
        </div>
      </section>
    </main>
  )
}

export default ForgotPassword
