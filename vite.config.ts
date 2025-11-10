import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()  ],
  server: {
    host: '0.0.0.0', // allows access from your local network
    port: 5173,      // you can set a custom port if needed
  },
})
