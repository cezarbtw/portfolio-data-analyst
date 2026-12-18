import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const email = 'abraaocezarIL@outlook.com';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <section id="contato" className="contact-section section-pad">
      <div className="contact-top"><span className="section-index">04 / Contato</span><span>Tem um desafio em dados?</span></div>
      <h2>Vamos <em>conversar.</em></h2>
      <p>Estou aberto a projetos e oportunidades em análise de dados e Business Intelligence. Conte o que você tem em mente.</p>
      <div className="contact-actions">
        <a className="contact-email" href={`mailto:${email}`}>{email} <span aria-hidden="true">↗</span></a>
        <button type="button" className={`copy-email${copied ? ' is-copied' : ''}`} onClick={copyEmail} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={copied ? 'copied' : 'copy'}
              initial={reducedMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
              transition={{ duration: reducedMotion ? 0 : .16 }}>
              {copied ? 'Copiado! ✓' : 'Copiar e-mail'}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
      <div className="contact-socials">
        <a href="https://www.linkedin.com/in/cezarinaciol/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href="https://github.com/cezarbtw" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a href="https://wa.me/5562982801501" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
      </div>
    </section>
  );
}
