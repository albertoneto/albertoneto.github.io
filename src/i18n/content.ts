// Todo texto do site nas duas línguas. Fonte: LinkedIn do Alberto (nov/2026) e lojas/sites públicos.
// Nunca inventar papel, data ou número. Projeto da 762 nunca aparece pelo nome.
// Tom: enxuto. Uma ideia por frase, sem repetir o que o topo já disse.
export type Lang = 'en' | 'pt';

export type Case = {
  id: string;
  title: string;
  org: string;
  inspector: { k: string; v: string }[];
  pitch: string;
  sections: { h: string; p?: string; list?: string[] }[];
  results: { value: string; label: string }[];
  highlight?: { value: string; label: string }[];
  media: 'mangut' | 'rabiola' | 'dominoes';
  link?: { href: string; label: string };
};

export type Stage = { title: string; text: string; tags: string[] };
export type Practice = { title: string; text: string };

export type Job = { years: string; role: string; org: string; text: string; tags?: string[]; current?: boolean };

const en = {
  meta: {
    title: 'Alberto Assumpção · Tech Lead, Unity & C#',
    description: 'AI-native tech lead and system designer, 10+ years in Unity and C#, end to end from database to business. 5 shipped titles, 20M+ players.',
  },
  nav: { e2e: 'End to end', work: 'Work', more: 'Experience', contact: 'Contact', cv: 'CV', cvFile: '/cv/Alberto-Assumpcao-CV-en.pdf', switchLabel: 'PT', switchHref: '/pt/' },
  hero: {
    role: 'Tech Lead · Unity & C# · System design · AI-native',
    first: 'Alberto',
    last: 'Assumpção',
    lead: 'I build games, and the teams that build them.',
    sub: 'Tech lead with 10+ years in Unity and C#. Every layer from database to business, now with AI agents at every step.',
    hint: 'drag the hook',
    stats: [
      { value: '10+', label: 'years in Unity & C#' },
      { value: '20M+', label: 'players reached' },
      { value: '5', label: 'shipped titles' },
    ],
    shippedAt: 'Worked at',
    platforms: 'Shipped on',
    aiStack: 'AI stack',
    aiTools: ['Claude Code', 'Deterministic harness', 'MCP', 'Agent skills', 'Hooks', 'Scheduled agents'],
  },
  e2e: {
    title: 'End to end',
    kicker: 'AI-native · harness engineering · forward-deployed',
    lead: 'AI made the generalist dangerous again. I know every layer and how to design them as one system, so I can point agents at the whole pipeline and spot when they are wrong.',
    fde: 'I sit with whoever owns the problem, spec it, build it end to end and stay until it runs.',
    lane: 'agents · every stage',
    stages: [
      { title: 'Business', text: 'Co-founded a coupon e-commerce, later acquired, and a game studio. Fundraising and platform deals.', tags: ['2× founder', 'Acquired', 'ID@Xbox'] },
      { title: 'Product & rules', text: 'Business rules into specs a team, or an agent, can build. Scope traded with directors.', tags: ['Specs', 'Scope', 'Stakeholders'] },
      { title: 'Backend & data', text: 'Real-time Node.js, PHP and MySQL, WebSocket relays, game economies, third-party APIs.', tags: ['Node.js', 'PHP', 'MySQL', 'WebSocket'] },
      { title: 'Clients', text: 'Unity and C# on mobile, desktop, console, VR and live projection. Web front ends.', tags: ['Unity · C#', 'Mobile', 'Steam · Xbox', 'Quest', 'Web'] },
      { title: 'CI/CD & infra', text: 'Automated tests, one-click build and Steam upload, Node and static deploys, cron.', tags: ['CI/CD', 'GitHub Actions', 'steamcmd', 'Heroku'] },
      { title: 'System design & team', text: 'Systems that hold up: real-time, multiplayer, live ops. Engineering standards and the team’s AI workflow.', tags: ['System design', 'Architecture', 'Tech lead', 'AI workflow'] },
    ] as Stage[],
    practiceTitle: 'How I work with agents',
    practices: [
      { title: 'Context engineering', text: 'Living project memory and 20+ agent skills I wrote, one per domain, so every session starts like a senior on the project.' },
      { title: 'Tools, not chat', text: 'Agents drive Unity, Blender and the browser through MCP and CLIs: compile, test, play, screenshot, compare.' },
      { title: 'Deterministic harness', text: 'Agents explore; scripts, hooks, tests and permissions decide. 57 tests on the hook solver, headless Blender for UV, bake and export.' },
      { title: 'Shipped with agents', text: 'My studio’s outreach CRM and social scheduler, from first commit to production in under three months.' },
      { title: 'Background agents', text: 'A daily marketing briefing and weekly community-post drafts, which I review and post by hand.' },
      { title: 'Failure, written down', text: 'A package upgrade silently broke 15 of 77 dialogue choices. I audited all 111 graphs, fixed it and wrote it into project memory.' },
    ] as Practice[],
    radar: {
      label: 'On my radar',
      text: 'Linus Torvalds: AI is a tool, and whoever submits owns the code. Uncle Bob: a gauntlet of tests instead of line-by-line review. Same conclusion as mine.',
    },
    results: [
      { value: '20+', label: 'agent skills written' },
      { value: '2', label: 'companies founded, one acquired' },
      { value: 'MCP', label: 'Unity, Blender and browser wired to agents' },
    ],
  },
  workTitle: 'Selected work',
  cases: [
    {
      id: 'mangut',
      title: 'Mangut',
      org: 'Pink Mango · my studio',
      inspector: [
        { k: 'Role', v: 'Founder · director · lead programmer' },
        { k: 'Engine', v: 'Unity 2D · C#' },
        { k: 'Middleware', v: 'FMOD · Rewired · Steamworks' },
        { k: 'Platforms', v: 'Steam · Xbox (2027)' },
      ],
      pitch: 'A hand-painted precision platformer about a delivery rider racing to pay the bills.',
      sections: [
        {
          h: 'Problem',
          p: 'A grappling-hook platformer lives on feel. Rigidbody physics could not give frame-exact control.',
        },
        {
          h: 'What I built',
          list: [
            'Custom kinematic movement, no Rigidbody2D: coyote time, jump buffer, apex hang, corner correction.',
            'The rope as a pure solver behind 57 EditMode tests, retunable without regressions.',
            'Speedrun stack: millisecond timer, instant restart, versioned Steam leaderboards.',
            'One-click Build & Ship: local build plus steamcmd upload to the right branch.',
          ],
        },
      ],
      results: [
        { value: '41 min', label: 'average demo session' },
        { value: 'Top 10', label: 'Embratur “Brasil Tá Pra Game” award' },
        { value: 'ID@Xbox', label: 'publishing contracts signed' },
      ],
      media: 'mangut',
      link: { href: 'https://store.steampowered.com/app/3195840/', label: 'Steam page' },
    },
    {
      id: 'dominoes',
      title: 'Dominoes',
      org: 'Gazeus Games',
      inspector: [
        { k: 'Role', v: 'Unity C# developer' },
        { k: 'Games', v: 'Dominoes Jogatina · Dominoes Battle' },
        { k: 'Platforms', v: 'Android · iOS · Facebook Gaming · Netflix Games' },
        { k: 'Model', v: 'Free to play · live ops' },
      ],
      pitch: 'Multiplayer dominoes from one of Brazil’s biggest casual studios. I worked on it twice.',
      sections: [
        {
          h: '2019 · Dominoes Jogatina',
          p: 'Ported the original game from native to Unity: 20M+ downloads, 10M+ on Google Play alone.',
        },
        {
          h: '2021–22 · Dominoes Battle',
          list: [
            'Core gameplay: 2 or 4 players, four rule sets, online matches, reconnection.',
            'Live ops: leagues, rankings, events, missions, chat, soft currency.',
            'Integrations from Google Play and App Store to Facebook Gaming and Netflix Games.',
          ],
        },
      ],
      results: [
        { value: '4', label: 'storefronts, from Google Play to Netflix' },
        { value: '7', label: 'languages' },
        { value: '2×', label: 'times on the franchise' },
      ],
      highlight: [
        { value: '20M+', label: 'downloads on Android & iOS · Dominoes Jogatina' },
        { value: 'Netflix', label: 'Games · Dominoes Battle' },
        { value: '4.7★', label: 'App Store · Dominoes Battle' },
      ],
      media: 'dominoes',
      link: { href: 'https://apps.apple.com/app/id1521913067', label: 'App Store' },
    },
    {
      id: 'rabiola',
      title: 'Rabiola',
      org: 'Okoto Studio · Black Public Media',
      inspector: [
        { k: 'Role', v: 'Unity C# developer · architect of the VR version' },
        { k: 'Engine', v: 'Unity · C#' },
        { k: 'Network', v: 'Node.js · WebSocket · Heroku' },
        { k: 'Platforms', v: 'Meta Quest · projection + phones' },
      ],
      pitch: 'Flying a kite over Rio: in VR from a favela rooftop, and on the street in a sky projected on a building.',
      sections: [
        {
          h: 'Rabiola Tales · VR',
          p: 'Developed and architected this Meta Quest kite simulator. The goal: the real feel of a rooftop kite.',
          list: [
            'Custom flight model: wind, lift, drag and line tension.',
            'Line control with tracked hands.',
          ],
        },
        {
          h: 'Rabiola Céu Aberto · projection',
          p: 'The street spin-off: open a page, get a kite, fly it with up to 25 strangers. No second take.',
          list: [
            'Unity projection client, Node.js WebSocket relay and a web controller. Nothing to install.',
            'Live-event hardening: heartbeat under the host idle cutoff, kite resume after drops, clean resets.',
          ],
        },
      ],
      results: [
        { value: '26', label: 'players flying at once' },
        { value: '0', label: 'apps to install' },
        { value: 'US$25K', label: '2nd place, Pitch Black 2022' },
      ],
      media: 'rabiola',
      link: { href: 'https://rabiolaopen.com', label: 'Project site' },
    },
  ] as Case[],
  moreTitle: 'Experience',
  jobs: [
    { years: '2025 — now', role: 'Technical Lead', org: '762 Interactive', current: true,
      text: 'Technical direction of a strategy game in development: architecture, standards and the team’s AI workflow. Still hands-on in Unity.', tags: ['Unity 6', 'Architecture', 'AI workflow'] },
    { years: '2022 — 2025', role: 'Founder, developer & director', org: 'Pink Mango',
      text: 'Took Mangut from zero to Steam: core systems, roadmap, creative direction and fundraising.', tags: ['Steam', 'Xbox', 'AI agents'] },
    { years: '2023', role: 'Unity C# developer', org: 'Metaversando',
      text: 'Architected a cross-platform multiplayer platform with voice, screen sharing and avatars, on Web and Quest 2.', tags: ['Multiplayer', 'VR', 'Web'] },
    { years: '2020 — 2023', role: 'Unity C# developer', org: 'Okoto Studio',
      text: 'Rabiola Tales in VR, the projection client and real-time server of Rabiola Céu Aberto, and 360° exhibition pieces.', tags: ['VR', 'Networking', 'Installations'] },
    { years: '2019 · 2021 — 22', role: 'Unity C# developer', org: 'Gazeus Games',
      text: 'Ported Dominoes Jogatina to Unity (20M+ downloads), then gameplay, live ops and integrations for Dominoes Battle, up to Netflix.', tags: ['Mobile', 'Multiplayer', 'Live ops'] },
    { years: '2019 — 2021', role: 'Game creator & developer', org: 'Pink Mango',
      text: 'Created and shipped Rango on Google Play, with its own level editor.', tags: ['Mobile', 'Tools'] },
    { years: '2019 — 2020', role: 'Unity developer', org: 'Rebuliço',
      text: 'NaÀra, a 2D stealth platformer: core gameplay, level tools and the stealth AI.', tags: ['AI', 'Tools'] },
    { years: '2016 — 2018', role: 'Unity developer', org: 'YDreams · Arcolabs · Smash Mountain',
      text: 'Event installations (Barretos Cancer Hospital, NBA Fan Zone at Rock in Rio), an adventure-game framework shipped with the MC Gui game, and BeJJ’s gameplay and monetization.' },
    { years: '2011 — 2015', role: 'Co-founder & technical lead', org: 'Clickaê',
      text: 'Co-founded a coupon e-commerce and went from coding the site to leading up to five engineers. Stayed on as PM after Fnbox acquired it.', tags: ['Founder', 'E-commerce', 'Acquired'] },
  ] as Job[],
  education: 'Digital Games at Estácio · Computer Science at UFRJ · VR bootcamp at the Laboratório de Atividades do Amanhã',
  contact: {
    title: 'Contact',
    location: 'Rio de Janeiro, Brazil · UTC−3',
    languages: 'Portuguese · English · Spanish',
  },
  footer: 'Built with Astro.',
};

const pt: typeof en = {
  meta: {
    title: 'Alberto Assumpção · Tech Lead, Unity e C#',
    description: 'Tech lead com IA no fluxo e forte em system design, mais de 10 anos de Unity e C#, de ponta a ponta, do banco de dados ao negócio. 5 títulos lançados, 20 mi+ de jogadores.',
  },
  nav: { e2e: 'Ponta a ponta', work: 'Projetos', more: 'Experiência', contact: 'Contato', cv: 'Currículo', cvFile: '/cv/Alberto-Assumpcao-CV-pt.pdf', switchLabel: 'EN', switchHref: '/' },
  hero: {
    role: 'Tech Lead · Unity e C# · System design · IA no fluxo',
    first: 'Alberto',
    last: 'Assumpção',
    lead: 'Eu faço jogos, e os times que fazem jogos.',
    sub: 'Tech lead com mais de 10 anos de Unity e C#. Toda camada, do banco de dados ao negócio, hoje com agentes de IA em cada etapa.',
    hint: 'arraste o gancho',
    stats: [
      { value: '10+', label: 'anos de Unity e C#' },
      { value: '20M+', label: 'jogadores alcançados' },
      { value: '5', label: 'títulos lançados' },
    ],
    shippedAt: 'Trabalhei em',
    platforms: 'Lancei em',
    aiStack: 'IA no fluxo',
    aiTools: ['Claude Code', 'Harness determinístico', 'MCP', 'Skills de agente', 'Hooks', 'Agentes agendados'],
  },
  e2e: {
    title: 'Ponta a ponta',
    kicker: 'IA no fluxo · harness engineering · forward-deployed',
    lead: 'A IA deixou o generalista perigoso de novo. Conheço toda camada e sei desenhar todas como um sistema só, então aponto agentes pro pipeline inteiro e vejo quando eles erram.',
    fde: 'Sento com quem é dono do problema, escrevo a spec, construo de ponta a ponta e fico até rodar.',
    lane: 'agentes · em toda etapa',
    stages: [
      { title: 'Negócio', text: 'Co-fundei um e-commerce de cupons, depois comprado, e um estúdio de jogos. Captação e contrato com plataforma.', tags: ['2× fundador', 'Adquirida', 'ID@Xbox'] },
      { title: 'Produto e regras', text: 'Regra de negócio vira spec que time, ou agente, consegue construir. Escopo negociado com diretoria.', tags: ['Specs', 'Escopo', 'Stakeholders'] },
      { title: 'Backend e dados', text: 'Node.js em tempo real, PHP e MySQL, relays WebSocket, economia de jogo, APIs de terceiros.', tags: ['Node.js', 'PHP', 'MySQL', 'WebSocket'] },
      { title: 'Clientes', text: 'Unity e C# em mobile, desktop, console, VR e projeção ao vivo. Front-end web.', tags: ['Unity · C#', 'Mobile', 'Steam · Xbox', 'Quest', 'Web'] },
      { title: 'CI/CD e infra', text: 'Testes automatizados, build e upload pra Steam em um clique, deploy de Node e estático, cron.', tags: ['CI/CD', 'GitHub Actions', 'steamcmd', 'Heroku'] },
      { title: 'System design e time', text: 'Sistemas que aguentam: tempo real, multiplayer, live ops. Padrões de engenharia e o fluxo de IA do time.', tags: ['System design', 'Arquitetura', 'Liderança', 'Fluxo com IA'] },
    ],
    practiceTitle: 'Como eu trabalho com agentes',
    practices: [
      { title: 'Engenharia de contexto', text: 'Memória viva do projeto e mais de 20 skills de agente que escrevi, uma por domínio, pra toda sessão começar como um sênior do projeto.' },
      { title: 'Ferramenta, não chat', text: 'Agentes operam Unity, Blender e navegador por MCP e CLI: compilam, testam, jogam, tiram print e comparam.' },
      { title: 'Harness determinístico', text: 'O agente explora; scripts, hooks, testes e permissões decidem. 57 testes no solver do gancho, Blender headless pra UV, bake e export.' },
      { title: 'Entregue com agentes', text: 'O CRM de outreach e o agendador de redes do meu estúdio, do primeiro commit à produção em menos de três meses.' },
      { title: 'Agentes em segundo plano', text: 'Briefing diário de marketing e rascunhos semanais de post pra comunidade, que eu reviso e posto na mão.' },
      { title: 'Falha documentada', text: 'Um upgrade de pacote quebrou em silêncio 15 de 77 escolhas de diálogo. Auditei os 111 grafos, corrigi e registrei na memória do projeto.' },
    ],
    radar: {
      label: 'No meu radar',
      text: 'Linus Torvalds: IA é ferramenta, e quem envia responde pelo código. Uncle Bob: bateria de testes no lugar de revisão linha a linha. Mesma conclusão que a minha.',
    },
    results: [
      { value: '20+', label: 'skills de agente escritas' },
      { value: '2', label: 'empresas fundadas, uma adquirida' },
      { value: 'MCP', label: 'Unity, Blender e navegador ligados aos agentes' },
    ],
  },
  workTitle: 'Projetos',
  cases: [
    {
      id: 'mangut',
      title: 'Mangut',
      org: 'Pink Mango · meu estúdio',
      inspector: [
        { k: 'Papel', v: 'Fundador · diretor · programador líder' },
        { k: 'Engine', v: 'Unity 2D · C#' },
        { k: 'Middleware', v: 'FMOD · Rewired · Steamworks' },
        { k: 'Plataformas', v: 'Steam · Xbox (2027)' },
      ],
      pitch: 'Precision platformer pintado à mão sobre um entregador correndo pra pagar as contas.',
      sections: [
        {
          h: 'Problema',
          p: 'Platformer de gancho vive do feel. Física de Rigidbody não dava controle exato por frame.',
        },
        {
          h: 'O que eu construí',
          list: [
            'Movimento cinemático custom, sem Rigidbody2D: coyote time, jump buffer, apex hang, corner correction.',
            'A corda como solver puro atrás de 57 testes EditMode, retunável sem regressão.',
            'Stack de speedrun: timer em milissegundos, restart instantâneo, leaderboards da Steam versionados.',
            'Build & Ship em um clique: build local e upload por steamcmd pra branch certa.',
          ],
        },
      ],
      results: [
        { value: '41 min', label: 'sessão média na demo' },
        { value: 'Top 10', label: 'prêmio “Brasil Tá Pra Game” da Embratur' },
        { value: 'ID@Xbox', label: 'contratos de publicação assinados' },
      ],
      media: 'mangut',
      link: { href: 'https://store.steampowered.com/app/3195840/', label: 'Página na Steam' },
    },
    {
      id: 'dominoes',
      title: 'Dominoes',
      org: 'Gazeus Games',
      inspector: [
        { k: 'Papel', v: 'Dev Unity C#' },
        { k: 'Jogos', v: 'Dominoes Jogatina · Dominoes Battle' },
        { k: 'Plataformas', v: 'Android · iOS · Facebook Gaming · Netflix Games' },
        { k: 'Modelo', v: 'Free to play · live ops' },
      ],
      pitch: 'Dominó multiplayer de um dos maiores estúdios casuais do Brasil. Trabalhei nele duas vezes.',
      sections: [
        {
          h: '2019 · Dominoes Jogatina',
          p: 'Portei o jogo original de nativo pra Unity: 20 mi+ de downloads, 10 mi+ só no Google Play.',
        },
        {
          h: '2021–22 · Dominoes Battle',
          list: [
            'Gameplay central: 2 ou 4 jogadores, quatro regras, partida online, reconexão.',
            'Live ops: ligas, ranking, eventos, missões, chat, moeda virtual.',
            'Integrações do Google Play e da App Store ao Facebook Gaming e à Netflix Games.',
          ],
        },
      ],
      results: [
        { value: '4', label: 'lojas, do Google Play à Netflix' },
        { value: '7', label: 'idiomas' },
        { value: '2×', label: 'passagens pela franquia' },
      ],
      highlight: [
        { value: '20 mi+', label: 'downloads no Android e iOS · Dominoes Jogatina' },
        { value: 'Netflix', label: 'Games · Dominoes Battle' },
        { value: '4,7★', label: 'App Store · Dominoes Battle' },
      ],
      media: 'dominoes',
      link: { href: 'https://apps.apple.com/app/id1521913067', label: 'App Store' },
    },
    {
      id: 'rabiola',
      title: 'Rabiola',
      org: 'Okoto Studio · Black Public Media',
      inspector: [
        { k: 'Papel', v: 'Dev Unity C# · arquiteto da versão VR' },
        { k: 'Engine', v: 'Unity · C#' },
        { k: 'Rede', v: 'Node.js · WebSocket · Heroku' },
        { k: 'Plataformas', v: 'Meta Quest · projeção + celulares' },
      ],
      pitch: 'Empinar pipa no Rio: em VR, da laje na favela, e na rua, num céu projetado num prédio.',
      sections: [
        {
          h: 'Rabiola Tales · VR',
          p: 'Desenvolvi e arquitetei esse simulador de pipa pro Meta Quest. A meta: a sensação real da pipa na laje.',
          list: [
            'Modelo de voo custom: vento, sustentação, arrasto e tensão da linha.',
            'Controle da linha com as mãos rastreadas.',
          ],
        },
        {
          h: 'Rabiola Céu Aberto · projeção',
          p: 'O spin-off de rua: abre a página, ganha uma pipa, empina com até 25 desconhecidos. Sem segunda chance.',
          list: [
            'Cliente Unity da projeção, relay WebSocket em Node.js e controle web. Nada pra instalar.',
            'Blindagem de evento ao vivo: heartbeat abaixo do corte do host, retomada da pipa depois de queda, reset limpo.',
          ],
        },
      ],
      results: [
        { value: '26', label: 'jogadores ao mesmo tempo' },
        { value: '0', label: 'apps pra instalar' },
        { value: 'US$25 mil', label: '2º lugar, Pitch Black 2022' },
      ],
      media: 'rabiola',
      link: { href: 'https://rabiolaopen.com', label: 'Site do projeto' },
    },
  ],
  moreTitle: 'Experiência',
  jobs: [
    { years: '2025 — hoje', role: 'Technical Lead', org: '762 Interactive', current: true,
      text: 'Direção técnica de um jogo de estratégia em desenvolvimento: arquitetura, padrões e o fluxo de IA do time. Sigo com a mão no Unity.', tags: ['Unity 6', 'Arquitetura', 'Fluxo com IA'] },
    { years: '2022 — 2025', role: 'Fundador, dev e diretor', org: 'Pink Mango',
      text: 'Levei o Mangut do zero à Steam: sistemas centrais, roadmap, direção criativa e captação.', tags: ['Steam', 'Xbox', 'Agentes de IA'] },
    { years: '2023', role: 'Dev Unity C#', org: 'Metaversando',
      text: 'Arquitetei uma plataforma multiplayer multiplataforma com voz, tela compartilhada e avatares, em Web e Quest 2.', tags: ['Multiplayer', 'VR', 'Web'] },
    { years: '2020 — 2023', role: 'Dev Unity C#', org: 'Okoto Studio',
      text: 'Rabiola Tales em VR, o cliente da projeção e o servidor em tempo real do Rabiola Céu Aberto, e peças 360° pra exposições.', tags: ['VR', 'Rede', 'Instalações'] },
    { years: '2019 · 2021 — 22', role: 'Dev Unity C#', org: 'Gazeus Games',
      text: 'Portei o Dominoes Jogatina pra Unity (20 mi+ de downloads), depois gameplay, live ops e integrações do Dominoes Battle, até a Netflix.', tags: ['Mobile', 'Multiplayer', 'Live ops'] },
    { years: '2019 — 2021', role: 'Criador e dev', org: 'Pink Mango',
      text: 'Criei e lancei o Rango no Google Play, com editor de fases próprio.', tags: ['Mobile', 'Ferramentas'] },
    { years: '2019 — 2020', role: 'Dev Unity', org: 'Rebuliço',
      text: 'NaÀra, platformer 2D de stealth: gameplay central, ferramentas de fase e a IA do stealth.', tags: ['IA', 'Ferramentas'] },
    { years: '2016 — 2018', role: 'Dev Unity', org: 'YDreams · Arcolabs · Smash Mountain',
      text: 'Instalações de evento (Hospital de Amor de Barretos, NBA Fan Zone no Rock in Rio), um framework de aventura lançado com o jogo do MC Gui, e gameplay e monetização do BeJJ.' },
    { years: '2011 — 2015', role: 'Co-fundador e tech lead', org: 'Clickaê',
      text: 'Co-fundei um e-commerce de cupons e passei de programar o site a liderar até cinco devs. Fiquei como PM depois que a Fnbox comprou.', tags: ['Fundador', 'E-commerce', 'Adquirida'] },
  ],
  education: 'Jogos Digitais na Estácio · Ciência da Computação na UFRJ · Bootcamp de VR no Laboratório de Atividades do Amanhã',
  contact: {
    title: 'Contato',
    location: 'Rio de Janeiro, Brasil · UTC−3',
    languages: 'Português · Inglês · Espanhol',
  },
  footer: 'Feito com Astro.',
};

export const content = { en, pt };
