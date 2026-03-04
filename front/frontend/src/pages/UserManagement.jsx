import React, { useState, useEffect } from 'react'
import { userApi } from '../api/services'
import '../styles/UserManagement.css'

export default function UserManagement() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    user_id: '',
    username: '',
    email: '',
    password: ''
  })

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const result = await userApi.getUsers()
      if (result.data) {
        setUsers(Array.isArray(result.data) ? result.data : [result.data])
      }
    } catch (err) {
      setError('사용자 목록을 불러올 수 없습니다.')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleAdd = () => {
    setFormData({ user_id: '', username: '', email: '', password: '' })
    setEditingId(null)
    setShowForm(true)
  }

  const handleEdit = (user) => {
    setFormData({
      user_id: user.user_id,
      username: user.username,
      email: user.email,
      password: ''
    })
    setEditingId(user.user_id)
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      if (editingId) {
        // 수정
        const result = await userApi.updateUser(
          formData.user_id,
          formData.username,
          formData.email
        )
        if (result.success) {
          alert('사용자 정보가 수정되었습니다.')
        } else {
          setError(result.error || '수정 실패')
          return
        }
      } else {
        // 추가
        if (!formData.password) {
          setError('비밀번호를 입력하세요.')
          return
        }
        const result = await userApi.signup(
          formData.user_id,
          formData.username,
          formData.password,
          formData.email
        )
        if (result.success) {
          alert('새 사용자가 추가되었습니다.')
        } else {
          setError(result.error || '추가 실패')
          return
        }
      }
      
      setShowForm(false)
      setFormData({ user_id: '', username: '', email: '', password: '' })
      fetchUsers()
    } catch (err) {
      setError('요청 처리 중 오류가 발생했습니다.')
    }
  }

  const handleDelete = async (user_id) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      try {
        const result = await userApi.deleteUser(user_id)
        if (result.success) {
          alert('사용자가 삭제되었습니다.')
          fetchUsers()
        } else {
          setError(result.error || '삭제 실패')
        }
      } catch (err) {
        setError('삭제 중 오류가 발생했습니다.')
      }
    }
  }

  return (
    <div className="user-management">
      <div className="header">
        <h1>사용자 관리</h1>
        <button className="btn btn-primary" onClick={handleAdd}>
          + 새 사용자 추가
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <div className="form-container">
          <div className="form-box">
            <h2>{editingId ? '사용자 편집' : '새 사용자 추가'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="user_id">사용자 ID</label>
                <input
                  id="user_id"
                  name="user_id"
                  type="text"
                  value={formData.user_id}
                  onChange={handleInputChange}
                  disabled={!!editingId}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="username">이름</label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">이메일</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {!editingId && (
                <div className="form-group">
                  <label htmlFor="password">비밀번호</label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              )}

              <div className="form-actions">
                <button type="submit" className="btn btn-success">
                  저장
                </button>
                <button 
                  type="button" 
                  className="btn btn-cancel"
                  onClick={() => {
                    setShowForm(false)
                    setEditingId(null)
                  }}
                >
                  취소
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-container">
        {loading ? (
          <p>로딩 중...</p>
        ) : users.length === 0 ? (
          <p>사용자가 없습니다.</p>
        ) : (
          <table className="users-table">
            <thead>
              <tr>
                <th>사용자 ID</th>
                <th>이름</th>
                <th>이메일</th>
                <th>작업</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.user_id}>
                  <td>{user.user_id}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td className="actions">
                    <button 
                      className="btn btn-small btn-edit"
                      onClick={() => handleEdit(user)}
                    >
                      편집
                    </button>
                    <button 
                      className="btn btn-small btn-delete"
                      onClick={() => handleDelete(user.user_id)}
                    >
                      삭제
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}