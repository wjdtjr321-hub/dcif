# DCIF Frontend (Vite + React)

간단한 Vite + React 템플릿입니다. jQuery 예제와 백엔드 프록시가 포함되어 있습니다.

개발

```bash
cd front/frontend
npm install
npm run dev
```

빌드

```bash
cd front/frontend
npm run build
# 결과물은 front/frontend/dist에 생성됩니다.
```

Spring Boot에 통합하는 방법 (옵션)

- 빌드 후 `dist` 내용을 `front/src/main/resources/static` 또는 `master/src/main/resources/static` 등 Spring Boot의 정적 리소스 폴더로 복사하면, Spring Boot에서 정적 파일을 서빙합니다.
- 개발 중에는 `npm run dev`로 Vite 개발 서버(포트 3000)를 실행하고, Vite의 프록시를 통해 API 요청을 `http://localhost:8080`으로 전달하도록 설정했습니다.
