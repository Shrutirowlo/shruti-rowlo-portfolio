import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('react-dom') || id.includes('/react/') || id.includes('\\react\\')) {
            return 'vendor-react';
          }
          if (id.includes('gsap')) return 'vendor-gsap';
          if (id.includes('lenis')) return 'vendor-lenis';
          if (id.includes('lucide-react')) return 'vendor-icons';
        },
      },
    },
  },
});
