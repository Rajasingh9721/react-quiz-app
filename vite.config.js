import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH 
    ? process.env.VITE_BASE_PATH   // agar env variable set hai to use karo
    : '/',                         // default root path (Netlify/Vercel ke liye)
})
