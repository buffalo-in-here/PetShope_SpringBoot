import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Col, Container, Form, Image, Row } from 'react-bootstrap'
import { LockKeyhole, LogIn, UserRound } from 'lucide-react'
import { login } from '../../../services/auth'
import './UserLogin.css'

type LoginErrors = {
  username?: string
  password?: string
  form?: string
}

function UserLogin() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [errors, setErrors] = useState<LoginErrors>({})

  const validate = () => {
    const nextErrors: LoginErrors = {}

    if (!username.trim()) {
      nextErrors.username = 'Vui lòng nhập tên đăng nhập.'
    }

    if (!password) {
      nextErrors.password = 'Vui lòng nhập mật khẩu.'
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
      await login(username.trim(), password)
      navigate('/')
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : 'Đăng nhập thất bại.' })
    }
  }

  return (
    <main className="user-login-page">
      <Container className="user-login-shell">
        <Row className="user-login-panel g-0">
          <Col lg={4} className="user-login-media d-none d-lg-block">
            <Image
              src="/images/pet-house-login.jpg"
              alt="Chào mừng đến PetShop"
              className="user-login-media__image"
            />
          </Col>

          <Col lg={8} className="user-login-content">
            <div className="user-login-card">
              <p className="user-login-eyebrow">Tài khoản PetShop</p>
              <h1>Đăng nhập khách hàng</h1>

              {errors.form ? <div className="user-login-alert">{errors.form}</div> : null}

              <Form className="user-login-form" noValidate onSubmit={handleSubmit}>
                <Form.Group className="form-field" controlId="user-login-username">
                  <Form.Label>Tên đăng nhập</Form.Label>
                  <div className="input-with-icon">
                    <UserRound aria-hidden="true" size={18} />
                    <Form.Control
                      type="text"
                      name="username"
                      value={username}
                      onChange={(event) => setUsername(event.target.value)}
                      placeholder="Nhập tên đăng nhập"
                      autoComplete="username"
                      isInvalid={Boolean(errors.username)}
                    />
                    <Form.Control.Feedback type="invalid">{errors.username}</Form.Control.Feedback>
                  </div>
                </Form.Group>

                <Form.Group className="form-field" controlId="user-login-password">
                  <Form.Label>Mật khẩu</Form.Label>
                  <div className="input-with-icon">
                    <LockKeyhole aria-hidden="true" size={18} />
                    <Form.Control
                      type="password"
                      name="password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Nhập mật khẩu"
                      autoComplete="current-password"
                      isInvalid={Boolean(errors.password)}
                    />
                    <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                  </div>
                </Form.Group>

                <div className="user-login-options">
                  <Form.Check
                    type="checkbox"
                    id="user-remember-me"
                    label="Ghi nhớ đăng nhập"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                  />
                  <Link to="/forgot-password">Quên mật khẩu?</Link>
                </div>

                <div className="user-login-actions">
                  <Button className="user-login-button" type="submit">
                    <LogIn aria-hidden="true" size={18} />
                    Đăng nhập
                  </Button>
                  <Link to="/signup" className="btn signup-button">
                    Đăng ký
                  </Link>
                  <Link className="admin-login-link" to="/admin/login">
                    Đăng nhập quản trị
                  </Link>
                </div>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </main>
  )
}

export default UserLogin
