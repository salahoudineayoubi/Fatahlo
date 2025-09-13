import axios from "axios"

const axiosClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:4000/api/auth", 
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
})

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {

    if (error.response) {
      // Erreur côté serveur
      console.error("API error:", error.response.data)
    } else if (error.request) {
      // Pas de réponse
      console.error("No response from API")
    } else {
      // Erreur autre
      console.error("Axios error:", error.message)
    }
    return Promise.reject(error)
  }
)
export default axiosClient
