---
name: nova-lp
description: Cria uma nova landing page da NETZ Energia para uma cultura agrícola (ex.: /nova-lp soja, /nova-lp cana, /nova-lp leite), reaproveitando o modelo das LPs de café e laranja e cadastrando a página no hub. Use quando o usuário pedir uma LP nova para uma cultura, produto rural ou região.
---

# Nova landing page NETZ por cultura

Argumento: o tema (cultura, criação, região ou **campanha**), ex.: `soja`. Sem argumento, pergunte o tema.
**Campanha** (ex.: Black Friday): estude a campanha no site da NETZ (o pop-up da home é uma imagem: leia o texto dela),
use só o que ela promete, mostre as condições na íntegra e faça a página trocar sozinha depois do prazo.
Modelo: `netz-black-friday/` e `memoria/project-netz-black-friday.md`.
Responda sempre em pt-BR. Commit/push só quando o usuário pedir.

## O que já é fixo (não perguntar)

**Empresa.** NETZ Energia vende energia por assinatura (geração distribuída compartilhada): sem obra, sem
investimento, desconto na conta de luz. Distribuidoras atendidas: Cemig, CPFL, Equatorial GO e Elektro.
Consumo mínimo de 75 kWh líquidos. Não citar % de desconto no texto (o simulador usa "até 15%").

**Conversão.** CTA principal para `https://www.netzenergia.com.br/jornada-do-cliente?utm_source=lp&utm_medium=organico&utm_campaign=<cultura>`.
WhatsApp/telefone: +55 31 3268-9333.

**Marca.** Roxo #35247C, amarelo #F0AC2F, verde #2E8074, bege #EBE7DE/#F5F3EF, roxo vivo #712AD0.
Montserrat (títulos) e Open Sans (texto), hospedadas localmente. Logo e favicon em `netz-laranja/img/`.

**Estrutura (5 seções, pouco texto, foco em conversão):**
1. **Hero 3D guiado pela rolagem** (padrão desde 23/11/2026, ver `memoria/padrao-hero-3d.md`): o produto da
   cultura atravessa 4 etapas (destaque → processo → aparelho que acende em amarelo NETZ = energia → produto final),
   com o texto mudando junto. Etapa 0 é o hero de sempre: título "Energia mais barata para <o seu/a sua> <lugar da
   cultura>", texto de apoio e CTA. Café: grão → moedor → cafeteira → xícara. Laranja: laranja → caixa → espremedor → suco.
   Batata: pé de batata → lavadora → fritadeira → fritas. Black Friday: conta → usina solar → rede → conta pela metade (cofrinho recusado).
2. Como funciona: diagrama usina → rede → propriedade → conta, com uma animação ligada à dor de energia da cultura.
3. Simulador na unidade de produção da cultura: conta mensal + produção + preço da unidade → economia
   em unidades de produção e custo de energia por unidade (desconto de até 15%). Nunca use métricas genéricas
   (CO2, árvores, km).
4. FAQ curta.
5. CTA final com uma cena de encerramento ligada à cultura (café: amanhecer; laranja: pôr do sol no pomar).

Sem depoimentos, sem seção "onde atendemos". 3D só no hero (o resto da página segue 2D).

**Técnica (copiar da LP mais recente, hoje `netz-laranja/`):**
- HTML/CSS/JS estático em `landingpages/netz-<cultura>/`; GSAP + ScrollTrigger locais em `js/vendor/`.
- CSP rígida ('self', sem inline) na meta tag e nos 4 lugares: meta, `_headers`, `vercel.json`, `.htaccess`.
- LGPD: `js/consent.js` (Consent Mode v2, tudo negado), `GTM_ID` vazio de propósito,
  `politica-de-privacidade.html` (DPO dpo@netzenergia.com.br), `robots.txt`.
- **Link de parceiro (obrigatório em toda LP):** copie `js/link-parceiro.js` do modelo e inclua `<script src="js/link-parceiro.js" defer></script>` por último no `<body>`. Quem chega por `<página>/link/QUALQUERCODIGO` vê a página normal e todos os botões da jornada passam a ir para `https://www.netzenergia.com.br/jornada-do-cliente/link/QUALQUERCODIGO`. Mantenha a regra `/link/:codigo` no `_redirects`, `vercel.json` e `.htaccess` (domínio próprio); no GitHub Pages quem trata é o `404.html` da raiz.
- `prefers-reduced-motion` respeitado; página legível sem JS.
- ffmpeg: `%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg*\...\bin\ffmpeg.exe` (fora do PATH).

## Memória e mapa do projeto

- **Memória geral:** `landingpages/memoria/` (comece pelo `README.md`). Lá estão todas as decisões, preferências
  e o que o usuário já rejeitou em cada LP. É obrigatório ler antes de propor qualquer coisa.
- **Grafo de conhecimento:** `landingpages/graphify-out/` mapeia as LPs, o hub e a memória.
  Leia `GRAPH_REPORT.md` para a visão geral; para perguntas pontuais use
  `graphify query "<pergunta>"` (ex.: "como o simulador calcula a economia?") em vez de abrir arquivos às cegas.
  O mapa visual fica em `graphify-out/graph.html`.

## Passo a passo

1. **Ler o modelo.** Leia `memoria/` e `graphify-out/GRAPH_REPORT.md`; depois abra `netz-laranja/index.html`,
   `css/style.css` e `js/main.js` para copiar a base técnica.
2. **Pesquisar a cultura** (WebSearch, fontes oficiais: Cepea, Conab, Embrapa, associações do setor):
   unidade de produção e preço atual (com data e fonte), onde e quando a energia pesa
   (irrigação, secagem, ordenha, resfriamento, armazenagem...), vocabulário do produtor.
3. **Entrevista curta** (AskUserQuestion, uma rodada só, com recomendação marcada):
   - paleta de destaque da cultura (proponha 2 a 3, sempre com o roxo NETZ na estrutura);
   - skill de design (ui-taste foi usada no café; impeccable + design-taste-frontend na laranja);
   - a história do hero 3D: os 4 objetos (destaque, processo, aparelho de energia, final), com uma proposta pronta;
     nada de cortar o produto se ele for fruta (a laranja cortada foi rejeitada);
   - animação principal e cena final;
   - números padrão do simulador (proponha com base na pesquisa).
   Não pergunte o que já está fixo acima.
4. **Montar** `netz-<cultura>/` copiando a base técnica da laranja e trocando conteúdo, paleta,
   ilustrações e simulador. Apague restos da cultura anterior (grep por "laranja"/"pomar"/"caixa").
   **Hero 3D:** copie `netz-laranja/js/hero3d.js`, `js/vendor/three.module.min.js` (0.170), `RoomEnvironment.js`,
   o HTML do hero e o bloco "Hero" do CSS; troque só os objetos dentro de `aplica(p, t)` e os textos das etapas.
   Siga `memoria/padrao-hero-3d.md` (transições, o que já foi rejeitado e as armadilhas do login e da CSP).
   Gere `img/hero-<cultura>-3d.webp` como imagem estática.
5. **Conferir no navegador** (servidor `python -m http.server` na raiz; Playwright em 1440×900 e 390×844):
   sem erros no console e sem violação de CSP, simulador calcula certo, cookies aparecem, reduced-motion ok.
   Hero 3D: percorra as 4 etapas quadro a quadro nos dois tamanhos e teste também pela tela de login
   (`node scripts/protect.mjs <pasta>` com SITE_USER/SITE_PASSWORD, servir a pasta e entrar em contexto novo).
6. **Cadastrar no hub** (`landingpages/index.html`): novo card `card card--<cultura>` antes do "Em breve",
   com `--acento` em `hub.css`, título igual ao hero. Capture o hero em 1440×900 (esconda o aviso de cookies
   removendo a classe `tem-aviso-cookie` do `<html>` e ocultando o banner e o botão de WhatsApp; nunca use
   seletor `[class*=cookie]`, que esconde o `<html>`) e salve em `hub-img/netz-<cultura>.jpg`.
7. **Memória e grafo:** crie `memoria/project-netz-<cultura>.md` com as decisões (paleta, skill, unidade,
   fontes, o que foi rejeitado), adicione a linha no `memoria/README.md` e espelhe na memória do Claude Code
   (`project-netz-<cultura>.md` + `MEMORY.md`). Depois atualize o grafo: `/graphify . --update` na raiz.
8. **Entregar:** link local, o que foi decidido e o que ficou pendente (ex.: GTM, domínio).
