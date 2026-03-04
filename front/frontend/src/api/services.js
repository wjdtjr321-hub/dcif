import axios from 'axios'

// Gateway를 기준으로 Base URL 설정
const apiClient = axios.create({
  baseURL: 'http://localhost:9090/mes', // Gateway 경로
  timeout: 10000,
})

// Master 서비스 API 호출 함수
export const masterApi = {
  getMenuList: async (params = {}) => {
    const response = await apiClient.get('/master/menu/list', { params })
    // response.data.data 가 배열인지 확인
    return Array.isArray(response.data.data) ? response.data.data : []
  },

  getMasterDetail: async (id) => {
    const response = await apiClient.get(`/master/menu/${id}`)
    return response.data
  },

  createMaster: async (data) => {
    const response = await apiClient.post('/master/menu', data)
    return response.data
  },

  updateMaster: async (id, data) => {
    const response = await apiClient.put(`/master/menu/${id}`, data)
    return response.data
  },

  deleteMaster: async (id) => {
    const response = await apiClient.delete(`/master/menu/${id}`)
    return response.data
  },
}

// 메뉴 API (추가 필요 시)
export const menuApi = {
  getMenu: async () => {
    const response = await apiClient.get('/master/menu/list')
    return Array.isArray(response.data) ? response.data : []
  },
}