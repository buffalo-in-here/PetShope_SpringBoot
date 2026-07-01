import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Proxy các call API/ảnh sang backend Spring Boot (cổng 8080) khi chạy dev,
// để frontend gọi đường dẫn tương đối (/auth, /api, /UploadFiles) không bị CORS.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    global: 'window',
  },
  server: {
    proxy: {
      '/api': 'http://localhost:8080',
      '/auth': 'http://localhost:8080',
      '/upload': 'http://localhost:8080',
      '/ws': {
        target: 'http://localhost:8080',
        ws: true,
      },
    },
  },
})
