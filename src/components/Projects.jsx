import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { projects } from '../data/projects';
import NerPipelineSvg from './NerPipelineSvg';
import Reveal from './Reveal';

const preview = '/dashboards/tcmgo-paineis-preview.gif';

function ProjectLink({ project, children = 'Abrir estudo de caso' }) {
  return <Link className="project-link" to={`/projetos/${project.slug}`}>{children}<span aria-hidden="true">↗</span></Link>;
}

function moveCardLight(event) {
  if (event.pointerType === 'touch') return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
  card.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
}

export default function Projects() {
  const [portal, ner, commercial, ...otherProjects] = projects;
  const [openProject, setOpenProject] = useState(null);
  const reducedMotion = useReducedMotion();

  return (
    <section id="projetos" className="projects-section section-pad">
      <div className="section-shell">
        <div className="section-intro">
          <span className="section-index">01 / Trabalho selecionado</span>
          <div>
            <h2>Projetos com <em>contexto.</em></h2>
            <p>Dados públicos, auditoria e inteligência de negócio. Cada estudo mostra o problema, a abordagem e o resultado.</p>
          </div>
          <span className="section-aside" aria-hidden="true">06 projetos / dados em ação</span>
        </div>

        <div className="projects-bento">
          <Reveal className="bento-feature" delay={0}>
            <article className="featured-project project-card" onPointerMove={moveCardLight}>
              <div className="featured-copy">
                <div className="project-meta"><span>01 / Dados públicos</span><span>{portal.year}</span></div>
                <div className="featured-copy-main">
                  <p className="project-kicker">Em destaque · TCM-GO</p>
                  <h3>Painéis para o<br /><em>Portal do Cidadão.</em></h3>
                  <p className="project-description">Indicadores de meio ambiente dos 246 municípios goianos reunidos em cinco dimensões para consulta e comparação.</p>
                  <div className="project-tags"><span>Power BI</span><span>Python</span><span>SQL</span><span>ETL</span></div>
                  <ProjectLink project={portal} />
                </div>
              </div>
              <div className="featured-visual">
                <div className="visual-topline"><span>Visualização / 01—05</span><span>Portal do Cidadão</span></div>
                <Link to={`/projetos/${portal.slug}`} className="preview-image-link" aria-label="Abrir estudo de caso do Portal do Cidadão">
                  <picture>
                    <source media="(prefers-reduced-motion: reduce)" srcSet={portal.image} />
                    <img src={preview} alt="Prévia das cinco telas de meio ambiente do Portal do Cidadão" width="1100" height="730" />
                  </picture>
                </Link>
                <div className="visual-caption"><span>Águas · Esgoto · Resíduos · Drenagem · Gestão</span><span>Explorar ↗</span></div>
              </div>
            </article>
          </Reveal>

          <Reveal className="bento-side bento-ner" delay={110}>
            <article className="side-project project-card" onPointerMove={moveCardLight}>
              <div className="project-meta"><span>02 / Auditoria de dados</span><span>{ner.year}</span></div>
              <div className="side-visual ner-visual"><NerPipelineSvg /></div>
              <div className="side-content">
                <h3>Validação de API de NER <em>& reconciliação SQL.</em></h3>
                <p>{ner.shortSummary}</p>
                <div className="side-footer"><span>Python · SQL · API</span><ProjectLink project={ner} children="Ler o caso" /></div>
              </div>
            </article>
          </Reveal>

          <Reveal className="bento-side bento-bi" delay={180}>
            <article className="side-project project-card" onPointerMove={moveCardLight}>
              <div className="project-meta"><span>03 / Business Intelligence</span><span>{commercial.year}</span></div>
              <Link to={`/projetos/${commercial.slug}`} className="side-visual dashboard-visual" aria-label="Abrir estudo de caso do dashboard comercial">
                <img src={commercial.image} alt={commercial.imageCaption} loading="lazy" />
              </Link>
              <div className="side-content">
                <h3>Performance comercial <em>& funil de vendas.</em></h3>
                <p>{commercial.shortSummary}</p>
                <div className="side-footer"><span>Power BI · DAX</span><ProjectLink project={commercial} children="Ler o caso" /></div>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal className="more-projects" delay={90}>
          <div className="more-heading"><span>Outras investigações</span><span>04 — 06</span></div>
          {otherProjects.map((project) => {
            const isOpen = openProject === project.id;
            const panelId = `project-panel-${project.number}`;
            const buttonId = `project-trigger-${project.number}`;
            return (
              <div className={`project-accordion-item${isOpen ? ' is-open' : ''}`} key={project.id}>
                <button type="button" className="project-row project-accordion-trigger" id={buttonId}
                  aria-expanded={isOpen} aria-controls={panelId}
                  onClick={() => setOpenProject(isOpen ? null : project.id)}>
                  <span className="row-number">{project.number}</span>
                  <span className="row-title">{project.title}</span>
                  <span className="row-year">{project.year}</span>
                  <span className="row-arrow" aria-hidden="true">+</span>
                </button>
                <div className="project-accordion-panel" id={panelId} role="region" aria-labelledby={buttonId} aria-hidden={!isOpen} inert={!isOpen}>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div className="project-accordion-content"
                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.38, ease: [0.2, 0.75, 0.2, 1] }}>
                        <div className="project-accordion-copy"><p>{project.shortSummary || project.summary}</p><span>{project.tools}</span></div>
                        <ProjectLink project={project} children="Ver estudo de caso" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
