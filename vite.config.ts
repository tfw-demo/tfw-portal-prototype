import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' makes the built site work from any GitHub Pages sub-folder.
// Routing uses the URL hash (#/admin), so no server setup is needed.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
