import React from 'react'

export default function About() {
  return (
    <div>
      <div className="card">
        <h1>정보</h1>
        <p>DCIF 프로젝트에 대한 정보를 확인하세요.</p>
      </div>

      <div className="card">
        <h2>프로젝트 정보</h2>
        <dl style={{ lineHeight: '1.8' }}>
          <dt><strong>프로젝트명</strong></dt>
          <dd>DCIF (Digital Commerce & Integration Framework)</dd>

          <dt><strong>아키텍처</strong></dt>
          <dd>MSA (Microservices Architecture) + React Frontend + API Gateway</dd>

          <dt><strong>기술 스택</strong></dt>
          <dd>
            <ul>
              <li>프런트엔드: React 18 + Vite + React Router + Axios</li>
              <li>API Gateway: Spring Cloud Gateway (9090)</li>
              <li>백엔드: Spring Boot 2.5+ (9091, 9092, ...)</li>
              <li>데이터베이스: PostgreSQL</li>
              <li>캐시: Redis</li>
              <li>빌드: Gradle + npm</li>
            </ul>
          </dd>

          <dt><strong>포트 맵</strong></dt>
          <dd>
            <ul>
              <li>프런트엔드 Dev: 3000 (Vite)</li>
              <li>Gateway: 9090</li>
              <li>Front Service: 9091</li>
              <li>Master Service: 9092</li>
              <li>기타: 9093~9106</li>
            </ul>
          </dd>

          <dt><strong>주요 특징</strong></dt>
          <dd>
            <ul>
              <li>모든 UI는 Front 서비스의 React 앱에서 제공</li>
              <li>Gateway를 통한 통일된 API 라우팅</li>
              <li>마이크로서비스 추가 시 Gateway 설정만 수정</li>
              <li>Vite HMR로 빠른 개발 경험</li>
              <li>jQuery 호환성 지원</li>
            </ul>
          </dd>
        </dl>
      </div>

      <div className="card">
        <h2>개발 가이드</h2>
        <p>자세한 설명은 프로젝트의 README.md를 참고하세요:</p>
        <ul>
          <li>로컬 개발 환경 설정</li>
          <li>프런트엔드 개발 (npm run dev)</li>
          <li>백엔드 실행 (./gradlew bootRun)</li>
          <li>API 호출 방법</li>
          <li>라우팅 규칙</li>
          <li>배포 과정</li>
        </ul>
      </div>

      <div className="card">
        <h2>연락처</h2>
        <p>개발팀에 문의사항이 있으시면 연락주세요.</p>
        <p style={{ color: '#718096' }}>dev@dcif.local</p>
      </div>
    </div>
  )
}
