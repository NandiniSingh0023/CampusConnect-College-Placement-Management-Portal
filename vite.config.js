import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration for CampusConnect React application (Vercel SPA ready)
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
  },
})
