import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // La web se publica en https://adrimartinezmedina.github.io/react-portfolio-cv/
  // Si usas un dominio propio o Vercel/Netlify, cambia base a '/'.
  base: '/react-portfolio-cv/',
});
