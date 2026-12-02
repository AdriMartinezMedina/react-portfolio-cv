import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // La web se publica en https://adrimartinezmedina.github.io/react-portfolio-cv/
  // Si usas un dominio propio o Vercel/Netlify, cambia base a '/'.
  base: '/react-portfolio-cv/',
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
