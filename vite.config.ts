import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    server: {
      // 로컬 개발: /api 요청을 backend로 프록시해 same-origin으로 만든다 (CORS 불필요).
      // 운영에서는 같은 역할을 리버스 프록시(Nginx/Ingress/LB 등)의 /api 라우팅이 담당한다.
      proxy: {
        '/api': {
          target: env.VITE_PROXY_TARGET || 'http://localhost:8080',
          changeOrigin: true,
        },
      },
    },
  }
})
