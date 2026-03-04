import React, { useState, useEffect } from 'react'
import { masterApi } from '../api/services'

export default function MasterData() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      // Master 서비스에서 데이터 조회
      const result = await masterApi.getMenuList()
      setData(result)
    } catch (err) {
      setError(`데이터 조회 실패: ${err.message}`)
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="card">
        <h1>마스터 데이터</h1>
        <p>Master 마이크로서비스에서 데이터를 조회합니다.</p>
      </div>

      <div className="card">
        <div style={{ marginBottom: '1rem' }}>
          <button onClick={fetchData} disabled={loading}>
            {loading ? '로딩 중...' : '새로 고침'}
          </button>
        </div>

        {error && <div className="error">{error}</div>}

        {loading ? (
          <div className="loading">데이터를 불러오는 중입니다...</div>
        ) : data.length === 0 ? (
          <div className="error">표시할 데이터가 없습니다.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>이름</th>
                <th>설명</th>
                <th>생성일</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.description}</td>
                  <td>{item.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card">
        <h2>API 구조</h2>
        <p>프런트엔드는 다음 경로로 Master 서비스를 호출합니다:</p>
        <ul>
          <li><code>/api/master/list</code> — 마스터 데이터 목록</li>
          <li><code>/api/master/:id</code> — 상세 조회</li>
          <li><code>/api/master/health</code> — 헬스 체크</li>
        </ul>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#718096' }}>
          실제 요청은 Gateway(9090)를 통해 Master(9092)로 라우팅됩니다.
        </p>
      </div>
    </div>
  )
}
