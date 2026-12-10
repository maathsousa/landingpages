# Graph Report - landingpages  (2026-11-23)

## Corpus Check
- 45 files · ~44,293 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 447 nodes · 576 edges · 45 communities (28 shown, 17 thin omitted)
- Extraction: 87% EXTRACTED · 13% INFERRED · 0% AMBIGUOUS · INFERRED: 73 edges (avg confidence: 0.86)
- Token cost: 350,391 input · 0 output

## Community Hubs (Navigation)
- LP Batata
- LP Batata
- LP Laranja
- static.yml
- LP Café
- LP Irrigação
- LP Batata
- netz-cafe/js/hero3d.js
- LP Irrigação
- LP Laranja
- netz-black-friday/js/hero3d.js
- Padrão hero 3D por rolagem
- LP Black Friday
- netz-cafe/js/main.js
- LP Laranja
- ref_node_crypto
- Paleta preto + roxo NETZ + amarelo #F0AC
- Regra do simulador: 50% na 1ª conta, 15%
- netz-black-friday/js/consent.js
- netz-cafe/js/consent.js
- LP Irrigação
- LP Laranja
- Ação principal única: "Quero energia NET
- LP Irrigação
- netz-black-friday/js/main.js
- script.js
- boot.js (Black Friday)
- Campanha 50% na primeira conta
- CSP rígida ('self', sem inline)
- netz-black-friday/vercel.json
- netz-cafe/vercel.json
- LP Irrigação
- LP Laranja
- Aviso de cookies com Consent Mode v2 (ne
- LP Irrigação
- Distribuidora de energia
- Jornada do cliente NETZ (netzenergia.com
- Marca NETZ: roxo #35247C, amarelo #F0AC2
- Vídeos de licença livre (Pexels)

## God Nodes (most connected - your core abstractions)
1. `LP Black Friday NETZ (index.html)` - 17 edges
2. `LP Laranja (index.html)` - 16 edges
3. `Padrão hero 3D guiado pela rolagem` - 15 edges
4. `Landing page NETZ Café` - 14 edges
5. `LP Café` - 14 edges
6. `Aviso de privacidade e cookies NETZ Café` - 14 edges
7. `init()` - 14 edges
8. `Aviso de privacidade e cookies (Irrigação)` - 14 edges
9. `init()` - 13 edges
10. `LP Batata (index.html)` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Simulador em caixas de 40,8 kg` --semantically_similar_to--> `Simulador de economia em sacas de café`  [INFERRED] [semantically similar]
  memoria/project-netz-laranja.md → netz-cafe/index.html
- `Link politica-de-privacidade.html (Laranja)` --semantically_similar_to--> `Aviso de privacidade e cookies (Irrigação)`  [INFERRED] [semantically similar]
  netz-laranja/index.html → netz-irrigacao/politica-de-privacidade.html
- `Content-Security-Policy só self (Laranja)` --semantically_similar_to--> `Content-Security-Policy só self (Irrigação privacidade)`  [INFERRED] [semantically similar]
  netz-laranja/index.html → netz-irrigacao/politica-de-privacidade.html
- `Aviso de privacidade e cookies NETZ Café` --semantically_similar_to--> `Aviso de privacidade e cookies NETZ Laranja`  [INFERRED] [semantically similar]
  netz-cafe/politica-de-privacidade.html → netz-laranja/politica-de-privacidade.html
- `Hero 3D Batata (rolagem)` --semantically_similar_to--> `Hero 3D Laranja (rolagem, laranja ao suco)`  [INFERRED] [semantically similar]
  netz-batata/index.html → netz-laranja/index.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Simulador de irrigação e suas visualizações de economia** — netz_irrigacao_index_simulador, netz_irrigacao_index_atalhos_pivos, netz_irrigacao_index_fatia_do_pivo, netz_irrigacao_index_energia_por_hectare, netz_irrigacao_index_pivo_medio_65_ha [EXTRACTED 0.95]
- **LPs que seguem o padrão hero 3D por rolagem** — memoria_padrao_hero_3d_hero_3d_rolagem, memoria_project_netz_cafe_hero_3d_do_cafe, memoria_project_netz_laranja_hero_3d_da_laranja, memoria_padrao_hero_3d_hero_batata, memoria_padrao_hero_3d_hero_black_friday, netz_black_friday_index_hero_3d [EXTRACTED 1.00]
- **Segurança e LGPD das LPs (CSP, cookies, GTM, privacidade)** — memoria_project_netz_cafe_csp_rigida, memoria_project_netz_cafe_consent_mode_v2, memoria_project_netz_cafe_gtm, memoria_project_netz_cafe_politica_de_privacidade [EXTRACTED 1.00]
- **Fluxo de consentimento de cookies LGPD** — netz_batata_index_aviso_cookies, netz_batata_assets_js_consent, netz_laranja_index_aviso_cookies, netz_laranja_index_consent_js, netz_irrigacao_politica_de_privacidade_aviso_cookies, netz_cafe_politica_de_privacidade_categorias_de_cookies, netz_irrigacao_politica_de_privacidade_consent_js [INFERRED 0.85]
- **Fluxo de consentimento de cookies (LGPD)** — netz_black_friday_index_aviso_cookies, netz_black_friday_index_consent_js, netz_cafe_politica_de_privacidade_categorias_de_cookies, netz_cafe_politica_de_privacidade_lgpd [INFERRED 0.85]
- **Troca automática da campanha após 30/11** — memoria_project_netz_black_friday_prazo_automatico, netz_black_friday_index_boot_js, netz_black_friday_index_data_bf, netz_black_friday_index_simulador, netz_black_friday_index_final_cidade [INFERRED 0.85]
- **Fluxo de conversão: LP → CTA → jornada do cliente** — product_landing_pages_por_cultura, product_cta_unica, product_jornada_do_cliente [INFERRED 0.85]
- **Fluxo de consentimento LGPD (NETZ Café)** — netz_cafe_index_aviso_de_cookies, netz_cafe_index_dialogo_preferencias_de_cookies, netz_cafe_index_script_consent_js, netz_cafe_politica_de_privacidade_categorias_de_cookies, netz_cafe_politica_de_privacidade_escolha_de_cookies_no_armazenamento_local [INFERRED 0.85]
- **Funil de conversão das LPs por cultura** — netz_cafe_index_simulador, netz_cafe_index_cta_quero_energia_netz, netz_cafe_index_jornada_do_cliente, netz_cafe_index_whatsapp_netz, netz_laranja_index_simulador [INFERRED 0.85]
- **Padrão hero 3D por rolagem (Batata e Laranja)** — netz_batata_index_hero_3d, netz_batata_index_hero3d_js, netz_batata_index_trilha_batata_fritas, netz_laranja_index_hero_3d, netz_laranja_index_hero3d_js, netz_laranja_index_trilha_laranja_suco [INFERRED 0.85]
- **Simulador com economia em unidades da cultura** — netz_batata_index_simulador, netz_batata_index_pilha_sacas, netz_laranja_index_simulador, netz_laranja_index_pilha_caixas, netz_laranja_index_energia_por_caixa [INFERRED 0.85]
- **Simuladores de economia (desconto até 15%) por cultura** — netz_cafe_index_simulador, memoria_project_netz_laranja_simulador_em_caixas, memoria_project_netz_irrigacao_simulador_por_hectare [INFERRED 0.85]
- **Simuladores de economia na unidade do produtor** — product_simulador_unidade_produtor, netz_cafe_index_simulador [INFERRED 0.85]

## Communities (45 total, 17 thin omitted)

### Community 0 - "LP Batata"
Cohesion: 0.06
Nodes (40): abrirPreferencias(), aplicar(), fecharTudo(), ler(), salvar(), Como funciona (arco do sol, 4 passos), Créditos de fotos/vídeo Wikimedia Commons, CTA Jornada do Cliente NETZ (+32 more)

### Community 1 - "LP Batata"
Cohesion: 0.09
Nodes (35): Aviso de cookies LGPD (Batata), Diálogo de preferências de cookies (Batata), Aviso e preferências de cookies, js/consent.js, Aviso de privacidade e cookies (Black Friday), css/legal.css, Política de Privacidade da NETZ Energia, Link Aviso de privacidade e cookies (+27 more)

### Community 2 - "LP Laranja"
Cohesion: 0.08
Nodes (29): Aviso de cookies com Consent Mode v2, CSP rígida e assets locais, Diagrama usina → rede → fazenda → conta, Google Tag Manager (GTM_ID vazio), Hero 3D do café (grão → moedor → cafeteira → xícara), Hero em vídeo do Pexels (café), Identidade visual NETZ (roxo, amarelo, Montserrat/Open Sans), Jornada do cliente (destino dos CTAs) (+21 more)

### Community 3 - "static.yml"
Cohesion: 0.07
Nodes (29): concurrency, cancel-in-progress, group, environment, runs-on, steps, SITE_PASSWORD, SITE_USER (+21 more)

### Community 4 - "LP Café"
Cohesion: 0.10
Nodes (25): Aviso de cookies (LGPD), Cena Amanhecer sobre o cafezal (CTA final), Content-Security-Policy restritiva (só 'self'), CTA Quero energia NETZ (jornada do cliente), Dados estruturados schema.org (Organization, Service, FAQPage), Diagrama Como funciona (usina, rede, fazenda, conta), Comparativo de energia por saca produzida, FAQ: Dúvidas de quem toca a fazenda (+17 more)

### Community 5 - "LP Irrigação"
Cohesion: 0.12
Nodes (18): LP NETZ Irrigação (index.html), Atalhos do simulador (1, 3 e 10 pivôs), Aviso e diálogo de cookies (irrigação), CTA final: cena de anoitecer com pivô iluminado, Como funciona: pivô SVG gira com a rolagem e pinta o círculo, Dados estruturados schema.org (Organização, Serviço, FAQPage), Desconto de até 15% (irrigação, sem mostrar planos), Desconto de irrigante no horário reservado (mantido) (+10 more)

### Community 6 - "LP Batata"
Cohesion: 0.14
Nodes (8): comeca(), init(), aplica(), geometriaBatata(), laco(), liga(), poseSombra(), suavizaCostura()

### Community 7 - "netz-cafe/js/hero3d.js"
Cohesion: 0.15
Nodes (8): comeca(), init(), aplica(), geometriaGrao(), laco(), liga(), poseSombra(), suavizaCostura()

### Community 8 - "LP Irrigação"
Cohesion: 0.22
Nodes (12): abreFatia(), anima(), calcula(), escreve(), giraFatia(), giraPivo(), lerInteiro(), lerReais() (+4 more)

### Community 9 - "LP Laranja"
Cohesion: 0.16
Nodes (6): comeca(), init(), aplica(), laco(), liga(), poseSombra()

### Community 10 - "netz-black-friday/js/hero3d.js"
Cohesion: 0.17
Nodes (6): comeca(), init(), aplica(), laco(), liga(), poseSombra()

### Community 11 - "Padrão hero 3D por rolagem"
Cohesion: 0.15
Nodes (7): Backup do hero em vídeo (backups/), Hero 3D da batata (pé → lavadora → fritadeira → fritas), Imagem estática hero-<cultura>-3d.webp (827×900), motionsites.ai (inspiração), Palco sticky com .motion .hero.is-3d (460vh), Hero 3D da laranja (galho → caixa → espremedor → copo), Botão WhatsApp flutuante

### Community 12 - "LP Black Friday"
Cohesion: 0.15
Nodes (10): aplica(p, t) e janelas seg(p, a, b), hero3d.js (Three.js 0.170 local), Hero 3D da Black Friday (conta → guilhotina → moedas → cofrinho), Casca do login (scripts/login-shell.html), Three.js, Content-Security-Policy da LP Black Friday, js/hero3d.js, Hero 3D conta pela metade (+2 more)

### Community 13 - "netz-cafe/js/main.js"
Cohesion: 0.28
Nodes (10): anima(), calcula(), escalaDe(), escreve(), lerInteiro(), lerReais(), mascaraReais(), pintaPilha() (+2 more)

### Community 14 - "LP Laranja"
Cohesion: 0.28
Nodes (10): anima(), calcula(), escalaDe(), escreve(), lerInteiro(), lerReais(), mascaraReais(), pintaPilha() (+2 more)

### Community 15 - "ref_node_crypto"
Cohesion: 0.17
Nodes (6): enc, htmlFiles, include, OUT, ROOT, shell

### Community 16 - "Paleta preto + roxo NETZ + amarelo #F0AC"
Cohesion: 0.25
Nodes (7): Projeto LP Black Friday NETZ 2026, Skill de design impeccable, UTM utm_campaign=black-friday-2026, Grafo graphify-out, Memória geral das landing pages NETZ, Skill /nova-lp, CTA Quero energia NETZ (jornada do cliente)

### Community 17 - "Regra do simulador: 50% na 1ª conta, 15%"
Cohesion: 0.28
Nodes (8): Seção Como assinar (4 passos), FAQ da Black Friday, CTA final: cidade e campo acendendo + contagem, GSAP + ScrollTrigger, Dados estruturados JSON-LD (Organization, Offer, FAQPage), js/main.js, LP Black Friday NETZ (index.html), Simulador de economia Black Friday

### Community 18 - "netz-black-friday/js/consent.js"
Cohesion: 0.36
Nodes (5): abrirPreferencias(), aplicar(), fecharAviso(), gravar(), ler()

### Community 19 - "netz-cafe/js/consent.js"
Cohesion: 0.36
Nodes (5): abrirPreferencias(), aplicar(), fecharAviso(), gravar(), ler()

### Community 20 - "LP Irrigação"
Cohesion: 0.36
Nodes (5): abrirPreferencias(), aplicar(), fecharAviso(), gravar(), ler()

### Community 21 - "LP Laranja"
Cohesion: 0.36
Nodes (5): abrirPreferencias(), aplicar(), fecharAviso(), gravar(), ler()

### Community 22 - "Ação principal única: "Quero energia NET"
Cohesion: 0.25
Nodes (7): Distribuidoras atendidas: Cemig, CPFL, Elektro, Equatorial Goiás, Energia solar por assinatura (geração distribuída compartilhada), Jornada do cliente netzenergia.com.br, Landing pages NETZ por cultura agrícola, NETZ Energia, Produtores rurais (cafeicultores, citricultores), Regras comerciais (sem adesão, fidelidade opcional, créditos 60 meses, Lei 14.300/22)

### Community 23 - "LP Irrigação"
Cohesion: 0.29
Nodes (7): Card do hub: Batata, Card do hub: Black Friday, Card do hub: Café, Card do hub: Irrigação, Card do hub: Laranja, Hub de landing pages NETZ, Estilos do hub (hub.css)

### Community 24 - "netz-black-friday/js/main.js"
Cohesion: 0.38
Nodes (3): calcula(), deCampo(), escreve()

### Community 25 - "script.js"
Cohesion: 0.60
Nodes (3): pilha(), render(), update()

### Community 26 - "boot.js (Black Friday)"
Cohesion: 0.67
Nodes (3): boot.js (Black Friday), js/boot.js, Marcadores data-bf / data-pos-bf

### Community 27 - "Campanha 50% na primeira conta"
Cohesion: 0.50
Nodes (4): Campanha 50% na primeira conta, Lei 14.300/2022 (B Convencional), Pop-up bf2026.png da home netzenergia.com.br, Seção Tudo às claras (condições da campanha)

## Knowledge Gaps
- **77 isolated node(s):** `Script js/boot.js`, `Distribuidora de energia`, `Comparativo de energia por saca produzida`, `Jornada do cliente NETZ (netzenergia.com.br)`, `Pilha de sacas no simulador` (+72 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 190 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `LP Black Friday NETZ (index.html)` connect `Regra do simulador: 50% na 1ª conta, 15%` to `LP Batata`, `Padrão hero 3D por rolagem`, `LP Black Friday`, `Paleta preto + roxo NETZ + amarelo #F0AC`, `LP Irrigação`, `boot.js (Black Friday)`, `Campanha 50% na primeira conta`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **What connects `Script js/boot.js`, `Distribuidora de energia`, `Comparativo de energia por saca produzida` to the rest of the system?**
  _77 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `LP Batata` be split into smaller, more focused modules?**
  _Cohesion score 0.0647342995169082 - nodes in this community are weakly interconnected._
- **Why does `Aviso de privacidade e cookies (Black Friday)` connect `LP Batata` to `Regra do simulador: 50% na 1ª conta, 15%`, `boot.js (Black Friday)`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `LP Batata` be split into smaller, more focused modules?**
  _Cohesion score 0.09388335704125178 - nodes in this community are weakly interconnected._
- **Why does `Aviso de privacidade e cookies NETZ Café` connect `LP Batata` to `LP Café`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `LP Laranja` be split into smaller, more focused modules?**
  _Cohesion score 0.08387096774193549 - nodes in this community are weakly interconnected._