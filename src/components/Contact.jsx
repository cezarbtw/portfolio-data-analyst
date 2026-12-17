import React, { useEffect, useRef, useState } from 'react';

const email = 'abraaocezarIL@outlook.com';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef(null);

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
        <button type="button" className={`copy-email${copied ? ' is-copied' : ''}`} onClick={copyEmail} aria-live="polite">{copied ? 'Copiado! ✓' : 'Copiar e-mail'}</button>
      </div>
      <div className="contact-socials">
        <a href="https://www.linkedin.com/in/cezarinaciol/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href="https://github.com/cezarbtw" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a href="https://wa.me/5562982801501" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
      </div>
    </section>
  );
}
