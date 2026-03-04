import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { userApi } from '../api/services'
import '../styles/Auth.css'

export default function Signup() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    user_id: '',
    username: '',
    password: '',
    passwordConfirm: '',
    email: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const validateForm = () => {
    if (!formData.user_id || !formData.username || !formData.password || !formData.email) {
      setError('모든 필드를 입력하세요.')
      return false
    }

    if (formData.password !== formData.passwordConfirm) {
      setError('비밀번호가 일치하지 않습니다.')
      return false
    }

    if (formData.password.length < 6) {
      setError('비밀번호는 최소 6자 이상이어야 합니다.')
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setError('유효한 이메일 주소를 입력하세요.')
      return false
    }

    return true
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setError('')

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      const result = await userApi.signup(
        formData.user_id,
        formData.username,
        formData.password,
        formData.email
      )

      if (result.success) {
        alert('회원가입이 완료되었습니다. 로그인해주세요.')
        navigate('/login')
      } else {
        setError(result.error || '회원가입에 실패했습니다.')
      }
    } catch (err) {
      setError('서버 오류가 발생했습니다: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>회원가입</h1>
        <form onSubmit={handleSignup}>
          <div className="form-group">
            <label htmlFor="user_id">사용자 ID</label>
            <input
              id="user_id"
              name="user_id"
              type="text"
              placeholder="사용자 ID를 입력하세요"
              value={formData.user_id}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="username">이름</label>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="이름을 입력하세요"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">이메일</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="이메일을 입력하세요"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">비밀번호</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="비밀번호를 입력하세요"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="passwordConfirm">비밀번호 확인</label>
            <input
              id="passwordConfirm"
              name="passwordConfirm"
              type="password"
              placeholder="비밀번호를 다시 입력하세요"
              value={formData.passwordConfirm}
              onChange={handleChange}
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? '가입 중...' : '회원가입'}
          </button>
        </form>

        <p className="auth-link">
          이미 계정이 있으신가요? 
          <a href="/login"> 로그인</a>
        </p>
      </div>
    </div>
  )
}