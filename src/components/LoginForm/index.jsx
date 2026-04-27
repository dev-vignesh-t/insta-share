import {useState} from 'react'
import {useNavigate, Navigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const LoginForm = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const navigate = useNavigate()

  const token = Cookies.get('jwt_token')
  if (token !== undefined) return <Navigate to="/" replace />

  const onSubmit = async e => {
    e.preventDefault()
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify({username, password}),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      navigate('/', {replace: true})
    } else {
      setErrorMsg(data.error_msg)
    }
  }

  return (
    <div className="login-page">
      <div className="login-image-section">
        <img
          src="https://assets.ccbp.in/frontend/react-js/instagram-mini-project/login/instagram-mini-project-login-img.png"
          alt="website login"
          className="login-website-image"
        />
      </div>

      <div className="login-form-section">
        <div className="login-form-card">
          <div className="login-logo-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/instagram-mini-project/logo/instagram-mini-project-logo.png"
              alt="website logo"
              className="login-logo-image"
            />
            <h1 className="login-logo-title">Insta Share</h1>
          </div>

          <form onSubmit={onSubmit}>
            <div className="login-input-group">
              <label htmlFor="username" className="login-label">
                USERNAME
              </label>
              <input
                id="username"
                type="text"
                className="login-input"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Username"
              />
            </div>

            <div className="login-input-group">
              <label htmlFor="password" className="login-label">
                PASSWORD
              </label>
              <input
                id="password"
                type="password"
                className="login-input"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Password"
              />
              {errorMsg && <p className="login-error-msg">*{errorMsg}</p>}
            </div>

            <button type="submit" className="login-button">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginForm
