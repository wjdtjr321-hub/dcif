# DCIF — React + Vite + Spring Boot MSA

이 프로젝트는 **한 개의 React 프런트엔드(Front) + API Gateway + 여러 마이크로서비스**로 구성된 최신 아키텍처입니다.

## 프로젝트 구조

```
dcif/
├── front/              # Front 마이크로서비스 (UI 담당)
│   ├── frontend/       #   Vite + React 앱 (모든 UI 제공)
│   │   ├── src/
│   │   │   ├── api/         # API 클라이언트 & 서비스
│   │   │   │   ├── client.js    # Axios 설정
│   │   │   │   └── services.js  # Master, User, etc. API 호출 함수
│   │   │   ├── pages/       # 페이지 컴포넌트
│   │   │   │   ├── Home.jsx
│   │   │   │   ├── MasterData.jsx
│   │   │   │   └── About.jsx
│   │   │   ├── App.jsx      # 라우팅 설정
│   │   │   ├── main.jsx     # 진입점
│   │   │   └── main.css     # 스타일
│   │   ├── package.json
│   │   ├── vite.config.js
│   │   └── index.html
│   ├── src/            #   Java 백엔드
│   └── build.gradle
│
├── gateway/            # API Gateway (라우팅)
│   ├── src/            #   Spring Cloud Gateway
│   └── build.gradle
│
├── master/             # Master 마이크로서비스
│   ├── src/            #   비즈니스 로직
│   └── build.gradle
│
└── README.md
```

## 아키텍처 개요

```
┌──────────────────────────────────────────────────┐
│           브라우저 (http://localhost:3000)        │
│         또는 (http://localhost:9091)             │
└────────────────────┬─────────────────────────────┘
                     │
        ┌────────────▼──────────────┐
        │   Front React App         │
        │  ├─ Home 페이지           │
        │  ├─ Master 데이터 페이지  │
        │  ├─ About 페이지         │
        │  └─ React Router         │
        │    (라우팅)              │
        └────────────┬──────────────┘
                     │ /api 호출
        ┌────────────▼──────────────────┐
        │  API Gateway (9090)           │
        │  Spring Cloud Gateway         │
        │  - 요청 라우팅               │
        │  - CORS 처리                 │
        └────┬─────────────────────────┬┘
             │                         │
      /api/master/*          (향후) /api/user/*
             │                         │
        ┌────▼──────┐         ┌────────▼─────┐
        │  Master   │         │  User Svc    │
        │  (9092)   │         │  (9001)      │
        └───────────┘         └──────────────┘
```

## 설치 및 실행

### 1. 필수 요구사항

- Java 17+
- Node.js v18+, npm v9+
- PostgreSQL (데이터베이스)
- Redis (세션 캐시)

### 2. 프런트엔드 의존성 설치

```bash
cd front/frontend
npm install
```

### 3. 개발 모드 실행 (권장)

**터미널 1 — Front React 앱 (Vite Dev Server, HMR 지원)**
```bash
cd front/frontend
npm run dev
# → http://localhost:3000
```

**터미널 2 — 백엔드 서비스들 (별도)**
```bash
cd gateway
./gradlew bootRun
# → http://localhost:9090 (API Gateway)
```

```bash
cd master
./gradlew bootRun
# → http://localhost:9092 (Master Service)
```

### 4. 프로덕션 빌드

```bash
cd front/frontend
npm install
npm run build
# dist/ 폴더 생성

# Gradle로 static 리소스에 자동 배포 가능
cd front
./gradlew bootRun
# → http://localhost:9091 (정적 리소스 제공)
```

## 주요 기능

### ✅ React Router
- 페이지 기반 라우팅 (Home, MasterData, About)
- 클라이언트 사이드 라우팅 (SPA)

### ✅ API 클라이언트 레이어
- `src/api/client.js` — Axios 설정 & 인터셉터
- `src/api/services.js` — 서비스별 API 호출 함수
- 자동 프록시: `/api/*` → Gateway (9090) → 마이크로서비스

### ✅ jQuery 호환성
- React 컴포넌트에서도 jQuery 사용 가능
- 레거시 코드 통합 용이

### ✅ Hot Module Reload (HMR)
- 코드 수정 시 자동 새로고침
- 개발 경험 개선

## API 호출 예제

### Master 서비스 데이터 조회
```javascript
import { masterApi } from './api/services'

// 목록 조회
const list = await masterApi.getMasterList()

// 상세 조회
const detail = await masterApi.getMasterDetail(1)

// 데이터 생성
await masterApi.createMaster({ name: 'New Item' })

// 데이터 수정
await masterApi.updateMaster(1, { name: 'Updated' })

// 데이터 삭제
await masterApi.deleteMaster(1)

// 헬스 체크
const health = await masterApi.health()
```

### 향후 추가 API (예시)
```javascript
// User Service
const users = await userApi.getUserList()

// Product Service
const products = await productApi.getProductList()
```

## Gateway 라우팅 규칙

`gateway/src/main/resources/application.yml` 설정:
```yaml
routes:
  - id: front
    uri: http://localhost:9091/
    predicates:
      - Path=/mes/front/**

  - id: master
    uri: http://localhost:9092/
    predicates:
      - Path=/mes/master/**

  # 향후 추가 서비스
  - id: user
    uri: http://localhost:9001/
    predicates:
      - Path=/mes/user/**
```

### 마이크로서비스 추가 절차

1. **새 Backend 모듈 생성** (src/main/resources/application.yml에서 포트 설정)
2. **Gateway에 라우팅 규칙 추가**
3. **Front React에 API 호출 함수 추가** (`src/api/services.js`)
4. **새 페이지 컴포넌트 작성** (필요시)

## 포트 맵

| 서비스 | 포트 | Context Path | 설명 |
|--------|------|-------------|------|
| Front React Dev | 3000 | / | Vite 개발 서버 |
| Gateway | 9090 | /mes | API Gateway |
| Front | 9091 | /mes/front | UI 서비스 |
| Master | 9092 | /mes/master | 마스터 데이터 |
| User (향후) | 9001 | /mes/user | 사용자 관리 |
| Product (향후) | 9002 | /mes/product | 상품 관리 |

## Vite 프록시 설정

`front/frontend/vite.config.js`:
```javascript
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:9090/mes',  // Gateway로 프록시
      changeOrigin: true,
    }
  }
}
```

- `/api/master/*` → `http://localhost:9090/mes/master/*`
- `/api/user/*` → `http://localhost:9090/mes/user/*`

## 문제 해결

### 1. npm install 실패
```bash
npm cache clean --force
npm install
```

### 2. Gateway 라우팅 404 오류
- Gateway가 실행 중인지 확인: `http://localhost:9090`
- Master 서비스가 실행 중인지 확인: `http://localhost:9092`
- Gateway의 라우팅 규칙 재확인

### 3. CORS 에러
- Gateway의 `application.yml`에서 CORS 설정 확인
- `allowedOrigins` 에 `http://localhost:3000` 포함되어 있는지 확인

### 4. 포트 충돌
```bash
# 포트 확인 (Windows)
netstat -ano | findstr :9090

# 포트 확인 (macOS/Linux)
lsof -i :9090
```

## 다음 단계

1. **상태 관리 추가** (Redux/Zustand)
2. **TypeScript 마이그레이션**
3. **단위 테스트** (Vitest)
4. **Docker 컨테이너화**
5. **CI/CD 파이프라인** (GitHub Actions)
6. **인증 구현** (JWT)

## 참고 링크

- [Vite 공식 문서](https://vitejs.dev)
- [React Router 문서](https://reactrouter.com)
- [Axios 문서](https://axios-http.com)
- [Spring Cloud Gateway](https://spring.io/projects/spring-cloud-gateway)
- [Spring Boot](https://spring.io/projects/spring-boot)

## 환경 요구사항

- **Java**: JDK 17 이상
- **Node.js**: v18 이상
- **npm**: v9 이상
- **Gradle**: 7.6.1 (wrapper 자동 다운로드)

설치 확인:
```bash
java -version
node -v
npm -v
```

---

## 개발 모드 — 프런트엔드 (Vite 개발 서버, Hot-reload 지원)

### 1. 프런트엔드 의존성 설치

각 모듈의 `frontend` 디렉터리에서:
```bash
cd front/frontend
npm install
```
또는:
```bash
cd gateway/frontend
npm install
```
또는:
```bash
cd master/frontend
npm install
```

### 2. Vite 개발 서버 시작

각 모듈에서 (별도 터미널):
```bash
cd front/frontend
npm run dev
```

개발 서버 포트:
- **front/frontend**: http://localhost:3000
- **gateway/frontend**: http://localhost:3001
- **master/frontend**: http://localhost:3002

### 3. 백엔드 API 호출 (프록시)

Vite 개발 서버는 `/api` 요청을 백엔드(`http://localhost:8080`)로 자동 프록시합니다.

예:
```javascript
// React 컴포넌트
const res = await fetch('/api/health');
```

이는 자동으로 `http://localhost:8080/api/health`로 전달됩니다.

프록시 설정: 각 `vite.config.js`의 `server.proxy` 섹션 참고.

---

## 프로덕션 빌드 및 배포

### 옵션 1: 자동 빌드 스크립트 (권장)

**Windows PowerShell에서:**
```powershell
.\build-all-frontends.ps1
```

이 스크립트는:
1. 각 모듈의 `frontend`에서 `npm install`  
2. `npm run build` 실행 (Vite prod build)  
3. `dist` 폴더를 Spring Boot의 `src/main/resources/static`으로 복사

### 옵션 2: 수동 빌드

각 모듈에 대해:
```bash
cd front/frontend
npm install
npm run build
# dist가 생성됨
```

그 후 `dist` 내용을 `src/main/resources/static`으로 복사합니다.

### 옵션 3: Gradle 통합 (자동)

각 `build.gradle`에 `npmInstall`, `buildFrontend`, `copyFrontend` 작업이 포함되었습니다.

```bash
cd front
./gradlew build -x test
# (Java 컴파일 오류가 있는 경우 무시하고 프런트엔드 태스크만 실행하려면:)
./gradlew npmInstall buildFrontend copyFrontend
```

---

## Spring Boot 백엔드 실행

### 1. 포트 설정 확인

각 모듈의 `src/main/resources/application.yml`에서 포트 설정:
- **front**: 기본 포트 (yml 파일 참고)
- **gateway**: 기본 포트 (yml 파일 참고)
- **master**: 기본 포트 (yml 파일 참고)

### 2. 백엔드 시작

```bash
cd front
./gradlew bootRun
```

또는 IDE(IntelliJ, VS Code)에서 `FrontApplication.java` 클래스를 Run으로 실행.

---

## 정적 리소스 서배포

프런트엔드가 빌드되면 `src/main/resources/static`에 배포됩니다.

Spring Boot에서는 `/`로 접근하면 자동으로 정적 리소스를 제공합니다:

```
http://localhost:8080/     → index.html
http://localhost:8080/assets/*  → 번들된 JS/CSS
```

---

## React 컴포넌트 예제 (jQuery 사용)

`src/App.jsx`:
```javascript
import React, { useEffect } from 'react'
import $ from 'jquery'

export default function App() {
  useEffect(() => {
    $('#demo').text('jQuery is working!')
  }, [])

  return <div id="demo">Demo</div>
}
```

---

## 문제 해결

### npm install이 실패함
- Node.js 버전 확인: `node -v` (v18 이상 필요)
- 네트워크 확인 및 캐시 초기화:
  ```bash
  npm cache clean --force
  npm install
  ```

### Vite 빌드가 느림
- 대용량 의존성(React, jQuery 등)은 처음 빌드 시 시간이 오래 걸림.
- 이후 빌드는 캐시로 인해 더 빠름.

### 백엔드 API 호출 실패 (CORS 에러)
- Spring Boot에서 CORS 설정 확인.
- 또는 Vite 프록시 설정(`vite.config.js`)에서 `/api` 대신 실제 API 경로로 변경.

### Java 컴파일 오류 (front 모듈)
- `front` 모듈에 누락된 service 클래스가 있을 수 있음.
- 프런트엔드 빌드/배포는 Gradle 컴파일과 독립적으로 작동함.
- 필요시 프런트엔드 작업만 실행:
  ```bash
  cd front
  ./gradlew npmInstall buildFrontend copyFrontend
  ```

---

## 다음 단계

1. **기존 정적 자원 마이그레이션** — `webapp/` 폴더의 JSP/HTML을 React 컴포넌트로 전환 가능.
2. **API 분리** — 백엔드 API 엔드포인트 명세화 및 React에서 호출.
3. **상태 관리** — Redux/Zustand 도입 권장.
4. **프로덕션 배포** — Docker/Kubernetes 또는 클라우드 서비스 활용.

---

## 참고 링크

- [Vite 문서](https://vitejs.dev)
- [React 공식 문서](https://react.dev)
- [Spring Boot 공식 문서](https://spring.io/projects/spring-boot)
- [jQuery 문서](https://jquery.com)
