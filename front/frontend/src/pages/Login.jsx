import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { userApi } from '../api/services'
import '../styles/Auth.css'

export default function Login() {
  const navigate = useNavigate()
  const [user_id, setUserId] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await userApi.login(user_id, password)
      
      if (result.success || result.data) {
        // 로그인 성공 - 토큰 저장 (localStorage 또는 sessionStorage)
        localStorage.setItem('user', JSON.stringify(result.data))
        localStorage.setItem('isLoggedIn', 'true')
        navigate('/home')
      } else {
        setError(result.error || '로그인에 실패했습니다.')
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
        <h1>로그인</h1>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="user_id">사용자 ID</label>
            <input
              id="user_id"
              type="text"
              placeholder="사용자 ID를 입력하세요"
              value={user_id}
              onChange={(e) => setUserId(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">비밀번호</label>
            <input
              id="password"
              type="password"
              placeholder="비밀번호를 입력하세요"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? '로그인 중...' : '로그인'}
          </button>
        </form>

        <p className="auth-link">
          계정이 없으신가요? 
          <a href="/signup"> 회원가입</a>
        </p>
      </div>
    </div>
  )
}