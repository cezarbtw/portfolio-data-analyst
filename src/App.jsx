import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetail from './pages/ProjectDetail';
import Reveal from './components/Reveal';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    let retry;
    if (hash) {
      const targetId = hash.replace('#', '');
      const attemptScroll = () => {
        const el = document.getElementById(targetId);
        if (el) {
          const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
          el.scrollIntoView({ behavior });
          return true;
        }
        return false;
      };
      if (!attemptScroll()) {
        retry = window.setTimeout(attemptScroll, 80);
      }
      return () => window.clearTimeout(retry);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[var(--ink)]">
      {/* Cabeçalho fixo no topo com links e toggle de tema (h-[56px]) */}
      <Header />

      {/* Área de conteúdo centralizada (max-w ~1100px) */}
      <main className="site-main">
        <Hero />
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
  const { pathname } = useLocation();
  return (
    <>
      <ScrollManager />
      <div className="route-enter" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
    </>
  );
}
