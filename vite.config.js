import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this project from /citraanugerah/.
// If you deploy to a different URL or repository name, update this base path.
export default defineConfig({
  plugins: [react()],
  base: '/citraanugerah/',
})
