import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import GoiasMap from './GoiasMap';
import HeroIdentity from './HeroIdentity';
import useCountUp from '../hooks/useCountUp';
import './HeroVisual.css';

export default function Hero() {
  const [countRef, municipalityCount] = useCountUp(246);
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const group = { hidden: {}, visible: { transition: { staggerChildren: .1, delayChildren: .08 } } };
  const child = { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0, transition: { duration: .66, ease: [.2, .75, .2, 1] } } };
  return (
    <section id="sobre" className="hero-section" ref={sectionRef}>
      <div className="hero-topline">
        <span>Portfólio / Dados & inteligência</span>
        <span>Goiás, Brasil · {new Date().getFullYear()}</span>
      </div>

      <div className="hero-grid">
        <motion.div className="hero-copy" variants={group} initial={reducedMotion ? false : 'hidden'} animate="visible">
          <motion.p className="eyebrow" variants={child}><span className="status-dot" /> Abraão Leopoldino / Analista de dados</motion.p>
          <motion.h1 variants={child}>Dados com<br /><em>direção.</em></motion.h1>
          <motion.p className="hero-intro" variants={child}>
            Transformo bases complexas em análises claras, da preparação dos dados à decisão que elas ajudam a tomar.
          </motion.p>
          <motion.div className="hero-actions" variants={child}>
            <Link to="/#projetos" className="button-primary">Explorar projetos <span aria-hidden="true">↗</span></Link>
            <a href="mailto:abraaocezarIL@outlook.com" className="text-link">Vamos conversar <span aria-hidden="true">↗</span></a>
          </motion.div>
          <motion.div className="hero-note" variants={child}>
            <span className="note-number">AL / GO</span>
            <span>Python, SQL e Power BI aplicados a dados públicos, auditoria e inteligência de negócio.</span>
          </motion.div>
        </motion.div>

        <motion.div className="hero-visual" role="group" aria-label="Mapa de Goiás e assinatura visual de Abraão Leopoldino"
          initial={reducedMotion ? false : { opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reducedMotion ? 0 : .9, ease: [.2, .75, .2, 1], delay: .18 }}
          style={reducedMotion ? undefined : { y: visualY }}>
          <div className="map-heading"><span>Atlas de atuação / GO</span><span>15°55′S · 50°08′W</span></div>
          <figure className="hero-map-stage"><GoiasMap /></figure>
          <div className="hero-visual-bottom">
            <div className="map-footer" ref={countRef}>
              <strong aria-hidden="true">{municipalityCount}</strong>
              <span className="sr-only">246</span>
              <span>municípios em Goiás<br />representados nos painéis do TCM-GO</span>
            </div>
            <HeroIdentity />
          </div>
          <span className="map-side-label" aria-hidden="true">GOIÁS / BRASIL</span>
        </motion.div>
      </div>
      <div className="hero-bottomline"><span>Da base ao entendimento.</span><span>Role para ver o trabalho ↓</span></div>
    </section>
  );
}
