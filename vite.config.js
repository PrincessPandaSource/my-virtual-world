import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  if (command === 'build') {
    return {
      plugins: [react()],
    }
  } else {
    return {
      plugins: [react()],
      server: {
        proxy: {
          '/api': 'http://localhost:5000',
        },
      },
    }
  }
})
