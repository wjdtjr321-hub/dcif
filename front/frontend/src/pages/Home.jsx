import React, { useEffect } from 'react'
import $ from 'jquery'

export default function Home() {
  useEffect(() => {
    $('#jquery-demo').text('jQuery is working in React!')
  }, [])

  return (
    <div>
      <div className="card">
        <h1>DCIF 시스템에 오신 것을 환영합니다</h1>
        <p>React + Vite + Spring Boot MSA 아키텍처로 구축된 모던 엔터프라이즈 시스템입니다.</p>
      </div>

      <div className="card">
        <h2>시스템 구조</h2>
        <ul>
          <li><strong>프런트엔드</strong>: React + Vite (HMR 지원)</li>
          <li><strong>API Gateway</strong>: Spring Cloud Gateway (포트 9090)</li>
          <li><strong>마이크로서비스</strong>: Spring Boot (Master, User, Product, etc.)</li>
          <li><strong>라우팅</strong>: /api/master/*, /api/user/*, etc.</li>
        </ul>
      </div>

      <div className="card">
        <h2>jQuery 데모</h2>
        <div id="jquery-demo">jQuery 데모 메시지</div>
        <p style={{ marginTop: '1rem' }}>위의 텍스트는 jQuery로 업데이트되었습니다.</p>
      </div>

      <div className="card">
        <h2>빠른 링크</h2>
        <button onClick={() => window.location.href = '/master'}>
          마스터 데이터 보기
        </button>
      </div>
    </div>
  )
}
