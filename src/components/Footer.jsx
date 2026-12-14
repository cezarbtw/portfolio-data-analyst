import React from 'react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div><span>© {new Date().getFullYear()} Abraão Leopoldino</span><span>Feito em Goiás, Brasil.</span></div>
      <a href="/#sobre">Voltar ao início ↑</a>
    </footer>
  );
}
