@AGENTS.md

# Portfolio do Alberto Assumpção

Site pessoal. Prazo do pacote: 20/12/2026.

**O repo é público.** Nada aqui nem no site pode sugerir que o Alberto está procurando emprego (sem "open to work", "disponível", datas de busca, salário). O site fala de trabalho feito, não de disponibilidade.

**Projeto da 762interactive nunca aparece**, nem nome, nem sistema, nem imagem, aqui ou no site. A 762 entra só como empresa, com o Alberto de Tech Lead, em texto genérico.

## Decisões fechadas, não rediscutir sem motivo novo

- **Alvo:** Tech Lead ou Senior Unity/C# engineer.
- **Hospedagem:** GitHub Pages da conta pessoal **albertoneto** (`https://albertoneto.github.io`). Nunca usar a conta `alberto762`. Sem domínio próprio.
- **Stack:** Astro 7, estático, deploy por `.github/workflows/deploy.yml` (withastro/action, Node 22). Node local precisa ser >= 22.23.4; com Node antigo, `npx -y node@22 node_modules/astro/bin/astro.mjs <cmd>`.
- **Idiomas:** EN em `/`, PT em `/pt/`. Todo texto vive em `src/i18n/content.ts`, nas duas línguas.
- **Visual:** "debug view de engine": papel quadriculado claro, tinta preta, vermelho de sinal, verde de gizmo. Instrument Sans (títulos estreitados a 88% de largura) + JetBrains Mono (a mono do Rider, IDE de quem faz Unity; o nome no hero também é JetBrains Mono, 800 + 300); antes eram Bricolage Grotesque + IBM Plex Mono. Hero com corda verlet desenhada como gizmo de física. Cada case tem painel tipo Inspector; experiência como linha do tempo; contato só com local, idiomas e links. **Tom (dez/2026): um pouco mais corporativo**, a pedido dele (achou com vibe júnior): paleta grafite (papel neutro #f6f6f3, tinta #121418, painéis grafite azulado #1b1f26, vermelho de sinal #c23b22 e verde de gizmo #16784f com contraste AA em texto pequeno, verde claro #34b980 só em fundo escuro, sem azul), sem granulado, títulos menores em 700, fios de 1px, vermelho só como destaque. Sem letras em mola, links magnéticos nem tilt; ficam a corda, o dominó, a contagem e a linha do tempo.
- **Ponta a ponta (seção 01, dez/2026):** posicionamento AI-native + generalista de ponta a ponta (negócio, produto e regras, backend e dados, clientes, CI/CD e infra leve, time), num grafo de nós dentro da caixa de seleção verde "agentes · em toda etapa", mais "Como eu trabalho com agentes" (4 práticas: contexto, harness, entregue com agentes, falha documentada). Sem bloco de números: contagem de skills, MCP e lista de ferramentas não têm valor pra ele; as empresas ficam só nas tags do nó Negócio. AI stack: Claude Code, harness determinístico, engenharia de contexto. Vocabulário: engenharia de contexto, harness determinístico (agente explora, porta determinística decide), falha documentada, forward-deployed. A frase de abertura das práticas cita Linus Torvalds (IA como ferramenta, quem envia responde pelo código; política do kernel 2026) e Uncle Bob (bateria de testes no lugar de revisão linha a linha) como referência, sem idolatria. **Provas concretas de IA só de projetos próprios** (Mangut, CRM do estúdio, skills e ferramentas dele). Da 762 só o genérico "como o time trabalha com IA": nada do pipeline de lá, nem pessoas, nem usuários.
- **Mangut:** estúdio paralelo (Pink Mango, lança 2027 em Steam e Xbox).
- **Cases profundos:**
  1. Mangut: física custom, solver do gancho testado, speedrun/Steam, Build & Ship.
  2. Dominoes Battle (Gazeus): números de loja em destaque na mesa (20M+ downloads do Jogatina em Android e iOS, número do Alberto; 10M+ só no Google Play, conferido; 4.7★ App Store).
  3. Rabiola (um case só, duas partes, criação de Leonardo Souza): **Tales** (VR 6DoF, Quest/Rift, BPM + Vild Studio; Alberto fez a física da pipa e a interação) e **Céu Aberto / Open Skies** (Okoto Studio, spin-off do Tales; Alberto fez o cliente Unity da projeção, o relay WebSocket e a infra; 2º lugar Pitch Black 2022, US$ 25 mil). Fotos reais de rabiolaopen.com e render do Tales do pitch na BPM (© 2020 Leonardo Souza), creditados na legenda.
- **CV:** `cv/` (fora do git, tem telefone): `cv-en.html` e `cv-pt.html`, 1 página, gerados em PDF pelo Edge headless. Fonte: CV antigo do Alberto (nov/2026), sem o nome do projeto da 762. Dez/2026: entrou IA, system design e ponta a ponta; Rebuliço foi pra "Antes" pra caber em 1 página. A versão em `public/cv/` sai do mesmo HTML sem o telefone. Texto do LinkedIn em `cv/linkedin-en.md` e `cv/linkedin-pt.md`.
- **Experiência:** linha do tempo com dados do LinkedIn (in/albertoa89) e do CV antigo (Clickaê foi comprada pela Fnbox, ele ficou de PM até 2015): 762 (Tech Lead, sem nome do projeto), Pink Mango, Metaversando, Okoto, Gazeus (Jogatina 2019 refeito em Unity + Dominoes Battle 2021-22 até Netflix Games), Rango, Rebuliço, YDreams/Arcolabs/Smash Mountain, Clickae (co-fundador e tech lead). Topo: 10+ anos, 20M+ jogadores, 5 títulos (números do próprio LinkedIn).
- **Números:** só de fonte pública conferida ou dados pelo Alberto. Nada de agregador de terceiros.
- **Fora:** projetos políticos (Tanto Faz, Cavaro Negro, Amor por SP, MF26) e qualquer repo de código público.
- **Também no pacote:** CV em PDF (EN e PT, uma página, ATS-friendly) e texto do LinkedIn.

## Pendente do Alberto

Link do itch, detalhes concretos da física do Rabiola Tales e vídeo/GIF dele.
