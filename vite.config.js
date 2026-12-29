import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('@xyflow/react')) return 'reactflow'
            if (id.includes('framer-motion')) return 'motion'
            if (id.includes('react-icons') || id.includes('lucide-react')) return 'icons'
          }
        },
      },
    },
  },
})
