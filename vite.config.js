import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  // Served from https://abdullahbdour.github.io/react-weather-app/
  base: '/react-weather-app/',
  plugins: [react(), tailwindcss()],
})
