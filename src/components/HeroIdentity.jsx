import React from 'react';
import LogoMark from './LogoMark';
import './HeroIdentity.css';

/** A cartographic seal built around the official AL strokes. */
export default function HeroIdentity() {
  return (
    <div className="hero-identity" role="img" aria-label="Assinatura visual AL de Abraão Leopoldino">
      <span className="hero-identity__index" aria-hidden="true">AL / GO</span>
      <div className="hero-identity__seal" aria-hidden="true">
        <span className="hero-identity__orbit hero-identity__orbit--outer" />
        <span className="hero-identity__orbit hero-identity__orbit--inner" />
        <span className="hero-identity__cross hero-identity__cross--top" />
        <span className="hero-identity__cross hero-identity__cross--bottom" />
        <LogoMark className="logo-mark--hero" decorative />
      </div>
      <div className="hero-identity__caption" aria-hidden="true">
        <span>Abraão Leopoldino</span>
        <span>Dados & inteligência · Goiás</span>
      </div>
    </div>
  );
}
