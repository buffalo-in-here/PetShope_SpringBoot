import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Form } from 'react-bootstrap'
import { LockKeyhole, ShieldCheck, UserCog } from 'lucide-react'
import { isAdmin, login, logout } from '../../../services/auth'
import './AdminLogin.css'

type AdminLoginErrors = {
  username?: string
  password?: string
  form?: string
}

function AdminLogin() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<AdminLoginErrors>({})

  const validate = () => {
    const nextErrors: AdminLoginErrors = {}

    if (!username.trim()) {
      nextErrors.username = 'Vui lòng nhập tên đăng nhập quản trị.'
    }

    if (!password) {
      nextErrors.password = 'Vui lòng nhập mật khẩu quản trị.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!validate()) {
      return
    }

    try {
      const user = await login(username.trim(), password)
      if (!isAdmin(user)) {
        logout()
        setErrors({ form: 'Tài khoản này không có quyền quản trị.' })
        return
      }
      navigate('/admin/dashboard')
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : 'Đăng nhập thất bại.' })
    }
  }

  return (
    <main className="admin-login-page">
      <section className="admin-login-card">
        <div className="admin-login-brand">
          <span className="admin-login-icon">
            <ShieldCheck aria-hidden="true" size={28} />
          </span>
          <div>
            <p>Quản trị PetShop</p>
            <h1>Đăng nhập quản trị</h1>
          </div>
        </div>

        {errors.form ? <div className="admin-login-alert">{errors.form}</div> : null}

        <Form className="admin-login-form" noValidate onSubmit={handleSubmit}>
          <Form.Group className="admin-form-field" controlId="admin-login-username">
            <Form.Label>Tên đăng nhập quản trị</Form.Label>
            <div className="admin-input-with-icon">
              <UserCog aria-hidden="true" size={18} />
              <Form.Control
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="admin"
                autoComplete="username"
                isInvalid={Boolean(errors.username)}
              />
              <Form.Control.Feedback type="invalid">{errors.username}</Form.Control.Feedback>
            </div>
          </Form.Group>

          <Form.Group className="admin-form-field" controlId="admin-login-password">
            <Form.Label>Mật khẩu</Form.Label>
            <div className="admin-input-with-icon">
              <LockKeyhole aria-hidden="true" size={18} />
              <Form.Control
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="1234"
                autoComplete="current-password"
                isInvalid={Boolean(errors.password)}
              />
              <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
            </div>
          </Form.Group>

          <Button className="admin-login-button" type="submit">
            Vào bảng điều khiển
          </Button>
        </Form>

        <div className="admin-login-footer">
          <Link to="/login">Đăng nhập khách hàng</Link>
          <Link to="/forgot-password">Quên mật khẩu?</Link>
        </div>
      </section>
    </main>
  )
}

export default AdminLogin
