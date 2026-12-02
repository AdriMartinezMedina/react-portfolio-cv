import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import { renderAllSections } from './utils';

// Antes de seguir un enlace interno (#seccion) se dibujan todas las secciones para que el salto sea exacto
document.addEventListener(
  'click',
  (e) => {
    if ((e.target as Element | null)?.closest?.('a[href^="#"]')) renderAllSections();
  },
  true,
);
// Si se entra con un ancla en la URL (p. ej. #caso-grupo-dynasoft), también
if (window.location.hash.length > 1) renderAllSections();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
