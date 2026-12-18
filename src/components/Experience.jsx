import React from 'react';

const experiences = [
  {
    period: '2024 — atual',
    role: 'Analista de Dados',
    organization: 'Tribunal de Contas dos Municípios de Goiás',
    context: 'Portal do Cidadão · Auditoria de dados',
    description: 'Desenvolvimento de esteiras ETL em Python e SQL, relatórios no Power BI para indicadores municipais e rotinas de validação da API de NER.'
  },
  {
    period: '2023 — atual',
    role: 'Pesquisador e desenvolvedor',
    organization: 'Projetos independentes em dados',
    context: 'Business Intelligence · Pesquisa aplicada',
    description: 'Projetos em modelagem dimensional, séries temporais, visão computacional e bancos de dados relacionais.'
  }
];

export default function Experience() {
  return (
    <section id="experiencia" className="experience-section section-pad">
      <div className="section-shell">
      <div className="section-intro">
        <span className="section-index">02 / Experiência</span>
        <div><h2>Experiência <em>profissional.</em></h2><p>Trabalho com problemas reais de dados, da extração à apresentação dos resultados.</p></div>
      </div>
      <div className="timeline">
        {experiences.map((item, index) => (
          <article className="timeline-item" key={item.role}>
            <span className="timeline-index">0{index + 1}</span>
            <div className="timeline-main">
              <p className="timeline-period">{item.period} · {item.context}</p>
              <h3>{item.role}</h3>
              <p className="timeline-org">{item.organization}</p>
            </div>
            <p className="timeline-description">{item.description}</p>
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}
