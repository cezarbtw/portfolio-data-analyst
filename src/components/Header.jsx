import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const links = [
  { label: 'Projetos', href: '/#projetos' },
  { label: 'Experiência', href: '/#experiencia' },
  { label: 'Competências', href: '/#competencias' },
  { label: 'Contato', href: '/#contato' },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Abraão Leopoldino, voltar ao início">
          <span className="brand-mark">AL<span className="brand-dot">.</span></span>
          <span className="brand-name">Abraão Leopoldino<small>Dados & inteligência</small></span>
        </Link>
        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação principal" id="site-navigation">
          {links.map((link) => <Link key={link.href} to={link.href} onClick={() => setMenuOpen(false)}>{link.label}</Link>)}
        </nav>
        <div className="header-actions">
          <button className="theme-button" type="button" onClick={toggleTheme} aria-label={`Ativar modo ${theme === 'light' ? 'escuro' : 'claro'}`} title={`Ativar modo ${theme === 'light' ? 'escuro' : 'claro'}`}>
            <span aria-hidden="true">{theme === 'light' ? '◐' : '☼'}</span>
          </button>
          <a className="header-contact" href="mailto:abraaocezarIL@outlook.com">Fale comigo <span aria-hidden="true">↗</span></a>
          <button className="menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="site-navigation" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}>{menuOpen ? 'Fechar' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '+'}</span></button>
        </div>
      </div>
    </header>
  );
}
