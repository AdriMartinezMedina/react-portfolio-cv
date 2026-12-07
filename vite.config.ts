import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // La web se publica en la raíz de un dominio propio: https://adrianmartinezmedina.dev/
  // Sin dominio propio, en GitHub Pages vive en /<repositorio>/ y habría que usar base: '/react-portfolio-cv/'.
  base: '/',
  define: {
    // Mes de la última publicación ('AAAA-MM'), se muestra en el pie de página
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 7)),
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
