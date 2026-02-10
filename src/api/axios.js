import axios from "axios"

const api = axios.create({
  baseURL: "https://mock-api.smartcampus.local",
  headers: {
    "Content-Type": "application/json",
  },
})

// Optional: attach auth token later
api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"))
  if (user) {
    config.headers.Authorization = "Bearer dummy-token"
  }
  return config
})

export default api
