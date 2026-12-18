# Portfólio — Abraão Leopoldino

Portfólio profissional de Abraão Leopoldino, analista de dados e Business Intelligence. Os estudos de caso apresentam trabalho com Python, SQL e Power BI, inclusive indicadores públicos dos 246 municípios goianos.

## Direção visual

A direção Atlas Noturno usa azul carvão (#0B1020), painéis azul ardósia (#17243C), texto claro (#F4F7FC), azul luminoso (#A8BCFF) e amarelo pontual (#F3D88C). O modo claro permanece disponível. Bricolage Grotesque compõe os títulos; Schibsted Grotesk, o texto; JetBrains Mono, os dados.

O hero reúne a malha vetorial dos 246 municípios de Goiás e um selo grande baseado no monograma autoral AL. Os projetos aparecem em uma grade Bento assimétrica. Experiência ocupa uma faixa de contraste, competências são apresentadas em módulos e contato fecha a página em um bloco destacado. Motion for React cuida do progresso de leitura, das revelações, do acordeão e das transições de rota. A preferência por movimento reduzido é respeitada.

## Tecnologias

- React 19, React Router 7 e Vite 8
- Tailwind CSS 3.4 e CSS próprio
- Motion for React
- d3-geo e topojson para a malha de Goiás
- Playwright para auditoria visual e imagem social

## Arquivos principais

- src/components/Hero.jsx, GoiasMap.jsx e HeroIdentity.jsx: hero cartográfico, contador e selo AL.
- src/components/Projects.jsx: seis projetos reais, com grade Bento e acordeão.
- src/components/Experience.jsx, Skills.jsx e Contact.jsx: experiência, competências e contato.
- src/pages/ProjectDetail.jsx: estudos de caso com abas de imagens e visualizador.
- src/index.css, src/redesign.css e tailwind.config.js: tokens dos dois temas e composição responsiva.
- scripts/build-map.mjs: processamento da malha municipal do IBGE.
- scripts/generate-og-atlas.mjs: gera public/og-atlas.png (1200 × 630) para compartilhamento.

## Desenvolvimento

Use Node.js 20.19+ ou 22.12+. Instale as dependências e inicie o servidor:

    npm install
    npm run dev

Compile para produção:

    npm run build

A malha pode ser regenerada com node scripts/build-map.mjs. A imagem social pode ser regenerada com node scripts/generate-og-atlas.mjs. O gerador da imagem usa Chrome instalado no Windows, o navegador do Playwright em outros ambientes ou o caminho indicado pela variável CHROME_PATH.

## Deploy

O projeto está configurado para Vercel. O arquivo vercel.json preserva as rotas da aplicação de página única.
