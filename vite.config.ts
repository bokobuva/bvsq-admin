import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      src: "/src",
    },
  },
  server: {
    proxy:{
      "/api":{
        target: "https://bvsq.mk/api-v2",
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, "")
      },
      "/cdn":{
        target: "https://bvsq.mk/cdn",
        changeOrigin: true,
        rewrite: path => path.replace(/^\/cdn/, "")
      }
    }
  }
})
