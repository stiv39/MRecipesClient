import axios from 'axios'

// Set in .env for development and in .env.production for the production build
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

export default apiClient
