import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';
import { applyLang, education, experience, projects } from './data';
import { saveLang } from './i18n';

function renderIn(lang: 'es' | 'en') {
  saveLang(lang);
  applyLang(lang);
  return render(<App />);
}

describe('la web completa', () => {
  beforeEach(() => {
    window.location.hash = '';
  });

  it('se pinta en español con todas las secciones', () => {
    renderIn('es');
    for (const title of ['Sobre mí', 'Experiencia', 'Recomendaciones', 'Formación', 'Habilidades', 'Proyectos', 'Contacto']) {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
    }
    expect(document.documentElement.lang).toBe('es');
  });

  it('se pinta en inglés sin textos de la interfaz en español', () => {
    renderIn('en');
    for (const title of ['About me', 'Experience', 'Recommendations', 'Education', 'Skills', 'Projects', 'Contact']) {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
    }
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).queryByText('Sobre mí')).toBeNull();
    expect(document.documentElement.lang).toBe('en');
  });

  it('el selector ES/EN cambia el idioma de toda la página', () => {
    renderIn('es');
    const [headerSwitch] = screen.getAllByRole('group', { name: 'Idioma' });
    fireEvent.click(within(headerSwitch).getByRole('button', { name: 'EN' }));
    expect(screen.getByRole('heading', { level: 2, name: 'About me' })).toBeInTheDocument();
    expect(localStorage.getItem('portfolio:lang')).toBe('en');
  });

  it('pulsar una tecnología en Experiencia resalta los puestos donde se usó', () => {
    renderIn('es');
    const [kotlin] = screen.getAllByRole('button', { name: 'Kotlin' });
    fireEvent.click(kotlin);
    expect(screen.getByText(/Resaltando dónde he usado/)).toHaveTextContent('Kotlin: 1 de 4 puestos');
  });

  it('la vista compacta de Experiencia oculta los detalles de cada puesto', () => {
    renderIn('es');
    fireEvent.click(screen.getByRole('button', { name: 'Compacta' }));
    expect(document.querySelector('.timeline')).toHaveClass('timeline--compact');
    fireEvent.click(screen.getByRole('button', { name: 'Detallada' }));
    expect(document.querySelector('.timeline')).not.toHaveClass('timeline--compact');
  });

  it('el enlace "Cómo está hecha esta web" abre su página y el menú vuelve al portfolio', () => {
    renderIn('es');
    window.location.hash = '#como-esta-hecha';
    fireEvent(window, new HashChangeEvent('hashchange'));
    expect(screen.getByRole('heading', { level: 1, name: 'Cómo está hecha esta web' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 2, name: 'Sobre mí' })).toBeNull();

    window.location.hash = '#proyectos';
    fireEvent(window, new HashChangeEvent('hashchange'));
    expect(screen.getByRole('heading', { level: 2, name: 'Proyectos' })).toBeInTheDocument();
  });

  it('incluye el CV en formato documento para imprimir, con todos los puestos y estudios', () => {
    renderIn('en');
    const cv = document.querySelector('.print-cv')!;
    expect(cv).toBeInTheDocument();
    expect(cv.querySelector('h1')).toHaveTextContent('Adrián Martínez Medina');
    // Un bloque por puesto, estudio y proyecto
    expect(cv.querySelectorAll('.pcv-item')).toHaveLength(experience.length + education.length + projects.length);
    expect(cv).toHaveTextContent('Experience');
  });

  it('el formulario de contacto avisa de los campos que faltan en vez de enviar', () => {
    renderIn('es');
    fireEvent.click(screen.getByRole('button', { name: /Preparar email/ }));
    expect(screen.getByText('Dime cómo te llamas para poder responderte.')).toBeInTheDocument();
  });
});
