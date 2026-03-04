import axios from 'axios'

// API 클라이언트 설정
const apiClient = axios.create({
  baseURL: 'http://localhost:9090/mes',  // Gateway 포트 그대로
  timeout: 10000,
})

// 요청 인터셉터 (토큰 추가 등)
apiClient.interceptors.request.use(
  (config) => {
    // 필요시 Authorization header 추가
    // const token = localStorage.getItem('token')
    // if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// 응답 인터셉터 (에러 처리)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // 서버가 응답했지만 상태 코드가 2xx 범위를 벗어남
      console.error(`API Error ${error.response.status}:`, error.response.data)
    } else if (error.request) {
      // 요청이 전송되었지만 응답을 받지 못함
      console.error('No response received:', error.request)
    } else {
      console.error('Error:', error.message)
    }
    return Promise.reject(error)
  }
)

export default apiClient
