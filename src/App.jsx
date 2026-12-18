import { useEffect } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion, useScroll } from 'motion/react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetail from './pages/ProjectDetail';
import Reveal from './components/Reveal';

function ScrollManager({ pathname, hash }) {
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const targetId = decodeURIComponent(hash.slice(1));
    let frame = 0;
    let attempts = 0;
    const seek = () => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      } else if (attempts++ < 60) {
        frame = requestAnimationFrame(seek);
      }
    };
    frame = requestAnimationFrame(seek);
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

function ReadingProgress() {
  const { scrollYProgress } = useScroll({ trackContentSize: true });
  return <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />;
}

function Home() {
  return (
    <div className="site-page">
      <Header />
      <main className="site-main">
        <Hero />
        <div className="tech-band" aria-label="Ferramentas de trabalho">
          <div className="section-shell tech-band-inner"><span>Da fonte ao painel</span><div><span>Python</span><span>SQL</span><span>Power BI</span><span>ETL</span></div><span aria-hidden="true">GO ↗</span></div>
        </div>
        <Projects />
        <Reveal><Experience /></Reveal>
        <Reveal><Skills /></Reveal>
        <Reveal><Contact /></Reveal>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <ReadingProgress />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div className="route-enter" key={location.pathname}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.2, 0.75, 0.2, 1] }}>
          <ScrollManager pathname={location.pathname} hash={location.hash} />
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/projetos/:slug" element={<ProjectDetail />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
