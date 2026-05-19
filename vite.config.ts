import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      react: 'C:/Users/Admin/Downloads/Aixor v1.0/source/node_modules/react',
      'react-dom': 'C:/Users/Admin/Downloads/Aixor v1.0/source/node_modules/react-dom',
    },
    dedupe: ['react', 'react-dom'],
  },
})
