import React from 'react';
import { Link } from 'react-router-dom';
import GoiasMap from './GoiasMap';
import useCountUp from '../hooks/useCountUp';

export default function Hero() {
  const [countRef, municipalityCount] = useCountUp(246);
  return (
    <section id="sobre" className="hero-section">
      <div className="hero-topline">
        <span>Portfólio / Abraão Leopoldino</span>
        <span>Goiás, Brasil · {new Date().getFullYear()}</span>
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Analista de dados & Business Intelligence</p>
          <h1>Abraão<br /><em>Leopoldino.</em></h1>
          <p className="hero-intro">
            Transformo bases complexas em análises claras, da preparação dos dados à decisão que elas ajudam a tomar.
          </p>
          <div className="hero-actions">
            <Link to="/#projetos" className="button-primary">Explorar projetos <span aria-hidden="true">↗</span></Link>
            <a href="mailto:abraaocezarIL@outlook.com" className="text-link">Vamos conversar <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-note">
            <span className="note-number">01 / 03</span>
            <span>Python, SQL e Power BI aplicados a dados públicos, auditoria e inteligência de negócio.</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Mapa interativo dos municípios de Goiás">
          <div className="map-heading"><span>Campo de atuação</span><span>15°55′S · 50°08′W</span></div>
          <GoiasMap />
          <div className="map-footer" ref={countRef}><strong aria-hidden="true">{municipalityCount}</strong><span className="sr-only">246</span><span>municípios em Goiás<br />representados nos painéis do TCM-GO</span></div>
          <span className="map-side-label" aria-hidden="true">GOIÁS / BRASIL</span>
        </div>
      </div>
      <div className="hero-bottomline"><span>Dados públicos. Leitura clara.</span><span>Role para ver o trabalho ↓</span></div>
    </section>
  );
}
