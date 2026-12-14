import React from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import NerPipelineSvg from './NerPipelineSvg';

const preview = '/dashboards/tcmgo-paineis-preview.gif';

function ProjectLink({ project, children = 'Ver estudo de caso' }) {
  return <Link className="project-link" to={`/projetos/${project.slug}`}>{children} <span aria-hidden="true">↗</span></Link>;
}

export default function Projects() {
  const [portal, ner, commercial, ...otherProjects] = projects;

  return (
    <section id="projetos" className="projects-section section-pad">
      <div className="section-intro">
        <span className="section-index">01 / Projetos selecionados</span>
        <div>
          <h2>Trabalho em <em>perspectiva.</em></h2>
          <p>Uma seleção de projetos em dados públicos, auditoria e BI. Cada caso mostra o contexto, a abordagem e o resultado.</p>
        </div>
      </div>

      <article className="featured-project">
        <div className="featured-copy">
          <div className="project-meta"><span>01 · Dados públicos</span><span>2024</span></div>
          <p className="project-kicker">Projeto em destaque / TCM-GO</p>
          <h3>Painéis para o<br /><em>Portal do Cidadão.</em></h3>
          <p className="project-description">Indicadores de meio ambiente dos 246 municípios goianos reunidos em cinco dimensões para consulta e comparação no Portal do Cidadão.</p>
          <div className="project-tags"><span>Power BI</span><span>Python</span><span>SQL</span><span>ETL</span></div>
          <ProjectLink project={portal} />
        </div>
        <div className="featured-visual">
          <div className="visual-topline"><span>Prévia dos painéis</span><span>01—05 / GIF</span></div>
          <Link to={`/projetos/${portal.slug}`} className="preview-image-link" aria-label="Abrir estudo de caso e ver as cinco telas do Portal do Cidadão">
            <picture>
              <source media="(prefers-reduced-motion: reduce)" srcSet={portal.image} />
              <img src={preview} alt="Prévia animada das cinco telas de meio ambiente do Portal do Cidadão do TCM-GO" width="1100" height="730" />
            </picture>
          </Link>
          <div className="visual-caption"><span>Águas · Esgoto · Resíduos · Drenagem · Gestão</span><span>Ver telas completas ↗</span></div>
        </div>
      </article>

      <div className="project-pair">
        <article className="side-project">
          <div className="project-meta"><span>02 · Auditoria de dados</span><span>2024</span></div>
          <div className="side-visual ner-visual"><NerPipelineSvg /></div>
          <div className="side-content">
            <h3>Validação de API de NER <em>& reconciliação SQL.</em></h3>
            <p>{ner.shortSummary}</p>
            <div className="side-footer"><span>Python · SQL · API</span><ProjectLink project={ner} children="Ler o caso" /></div>
          </div>
        </article>
        <article className="side-project">
          <div className="project-meta"><span>03 · Business Intelligence</span><span>2023</span></div>
          <Link to={`/projetos/${commercial.slug}`} className="side-visual dashboard-visual" aria-label="Abrir estudo de caso do dashboard comercial">
            <img src={commercial.image} alt={commercial.imageCaption} loading="lazy" />
          </Link>
          <div className="side-content">
            <h3>Performance comercial <em>& funil de vendas.</em></h3>
            <p>{commercial.shortSummary}</p>
            <div className="side-footer"><span>Power BI · DAX</span><ProjectLink project={commercial} children="Ler o caso" /></div>
          </div>
        </article>
      </div>

      <div className="more-projects">
        <div className="more-heading"><span>Outras investigações</span><span>04 — 06</span></div>
        {otherProjects.map((project) => (
          <Link className="project-row" to={`/projetos/${project.slug}`} key={project.id}>
            <span className="row-number">{project.number}</span>
            <span className="row-title">{project.title}</span>
            <span className="row-year">{project.year}</span>
            <span className="row-arrow" aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
