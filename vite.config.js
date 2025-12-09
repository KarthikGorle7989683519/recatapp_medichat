import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
   base:"/recatapp_medichat/",
  plugins: [react()],
 
})
