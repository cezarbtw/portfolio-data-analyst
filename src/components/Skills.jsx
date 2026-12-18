import React from 'react';

const groups = [
  { number: '01', title: 'Análise & BI', description: 'Indicadores com contexto para orientar decisões.', skills: 'Power BI · DAX · Modelagem dimensional' },
  { number: '02', title: 'Engenharia de dados', description: 'Bases organizadas, limpas e prontas para análise.', skills: 'Python · Pandas · ETL · APIs' },
  { number: '03', title: 'Bancos & consultas', description: 'Perguntas complexas traduzidas em consultas confiáveis.', skills: 'SQL · MySQL · PostgreSQL · SQL Server' },
  { number: '04', title: 'Pesquisa aplicada', description: 'Métodos estatísticos e validação para problemas específicos.', skills: 'Séries temporais · NumPy · NER · YOLOv8' }
];

export default function Skills() {
  return (
    <section id="competencias" className="skills-section section-pad">
      <div className="section-shell">
      <div className="section-intro">
        <span className="section-index">03 / Competências</span>
        <div><h2>Competências <em>técnicas.</em></h2><p>A escolha técnica começa pelo problema que os dados precisam resolver.</p></div>
      </div>
      <div className="skills-grid">
        {groups.map((group) => (
          <article className="skill-item" key={group.number}>
            <span className="skill-number">{group.number} / 04</span>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <span className="skill-tools">{group.skills}</span>
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}
