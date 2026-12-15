
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      'happy-youth-production-5a03a502.up.railway.app',
      'my-expense-tracker.up.railway.app'
    ],
  },
})
