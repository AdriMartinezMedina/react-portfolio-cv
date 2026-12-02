import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Si despliegas en GitHub Pages bajo /nombre-repo/, cambia base a '/nombre-repo/'
  base: '/',
});
