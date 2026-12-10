# Padrão: hero 3D guiado pela rolagem

Criado em 23/11/2026 no café e repetido na laranja. É o hero padrão das LPs por cultura: substitui o vídeo do topo.
O usuário gostou ("ficou maneiro") e pediu que as próximas LPs sigam a mesma ideia.
Inspiração: motionsites.ai, uma galeria paga em que só se veem os vídeos de prévia.

## A ideia

O produto da cultura atravessa um pequeno processo, do campo ao consumo, enquanto a pessoa rola a página.
Em uma das etapas aparece uma máquina ou um aparelho que **acende em amarelo NETZ**: essa luz é a energia.
O texto da esquerda muda junto, em 4 etapas.

| LP | 1. Destaque | 2. Processo | 3. Energia (acende) | 4. Final |
|---|---|---|---|---|
| Café | grão | moedor manual de madeira | cafeteira italiana no fogão por indução | xícara com vapor |
| Laranja | laranja no galho | caixa de colheita de ripas enchendo | espremedor automático (laranja inteira entra na cúpula) | copo de suco entre duas laranjas |
| Batata | pé de batata no camalhão, arrancado com as batatas no estolão | esteira da lavadora com jato d'água (batata suja → limpa) | fritadeira elétrica: o cesto mergulha no óleo e a batata inteira sai em fritas | caixinha roxa de fritas entre duas batatas |
| Black Friday (campanha) | conta de luz com o total de R$ 500 | usina solar: o sol nasce e as placas acendem | a energia corre em pulsos pela torre até uma casa e um comércio, que acendem; a conta ganha "−50%" e a faixa de energia troca R$ 500 por R$ 250 | a conta pela metade entre a casa e o comércio iluminados |

Textos das etapas (adaptar o vocabulário da cultura):
0. o hero original: H1 "Energia mais barata para…", texto de apoio, CTA "Quero energia NETZ" e link secundário;
1. "Cada <unidade> … puxa energia." e onde a energia pesa nessa cultura (com fonte);
2. "A energia vem do sol, pela mesma rede." e "Nenhuma placa na <fazenda/no pomar>";
3. "E o que sobra fica no seu <café/pomar>." e o desconto na conta, com o CTA repetido.

Trilha de progresso embaixo, com o nome dos 4 objetos (ex.: Grão · Moedor · Cafeteira · Xícara).

## O que o usuário já decidiu

- 3D liberado neste hero (antes ele tinha recusado 3D e animação de grão; neste formato aprovou).
- **Cofrinho recusado** na Black Friday (24/11/2026, "ficou esquisito"): prefira objetos ligados ao que a NETZ faz
  (usina solar, rede, conta de luz, casa/comércio acendendo).
- **Laranja nunca cortada ao meio** (recusada em 12/11/2026). Mostrar a fruta sempre inteira.
- Na laranja, nada de rótulo acima do título (regra do brief e da impeccable). No café ficou um rótulo
  pequeno no H1 porque já existia antes; as etapas 1 a 3 não têm rótulo em nenhuma das duas.
- Transições: o objeto seguinte entra **deslizando pela lateral** e os dois interagem com espaço entre eles
  (no café, a tampa da cafeteira abre e o pó cai em arco; na laranja, as laranjas voam em arco para a cúpula).
  Objeto empilhado sobre o outro ou surgindo de baixo de repente ficou "esquisito".
- Nada pode passar por baixo do menu fixo do topo: manter os objetos abaixo de y≈1,9 na cena.

## Como está montado (copiar de `netz-laranja/`, a versão mais recente)

- `index.html`: `<section class="hero" data-hero3d>` → `.hero__palco` → `.hero__cena` com
  `<img class="hero__poster">` (imagem estática) e `<canvas data-hero-canvas>`; `.hero__inner` com
  `.hero__etapa[data-etapa="0..3"]`; `ol.hero__trilha li[data-marco]`; `p.hero__rolar`.
  Script: `<script type="module" src="js/hero3d.js">` depois do `main.js`.
- `css/style.css`, bloco "Hero": a seção vira `460vh` e o palco fica `position: sticky` **só** com
  `.motion .hero.is-3d`. Sem JS, sem WebGL ou com menos movimento, o hero tem altura normal e só a etapa 0.
- `js/hero3d.js`: Three.js **0.170** local (`js/vendor/three.module.min.js` + `RoomEnvironment.js` com o import
  reescrito para `./three.module.min.js`; não dá para usar importmap porque a CSP bloqueia script inline).
  Tudo modelado em código (Lathe, Box, Tube, folhas por vértice), sem modelos baixados.
  `aplica(p, t)` posiciona tudo a partir do progresso `p` (0 a 1) da rolagem: cada objeto usa janelas
  `seg(p, a, b)` com suavização, então a animação volta ao contrário quando se rola para cima.
  Etapas: p < 0,13 → 0; < 0,44 → 1; < 0,71 → 2; senão 3.
- `main.js`: só a entrada dos textos `[data-hero]`; o resto da página não muda.
- Imagem estática: abrir a página com menos movimento ligado, esconder textos e fundo, fotografar só o
  canvas com fundo transparente e salvar em `img/hero-<cultura>-3d.webp` (827×900).
- Backup antes de trocar: `backups/netz-<cultura>-hero-video-<data>/` (fora da publicação).

## Armadilhas já resolvidas

- **Scripts síncronos atrás do login (23/11/2026):** a LP da batata carrega scripts sem `defer`; escritos por
  `document.write` eles cortavam o resto da página (GSAP, simulador e hero nunca rodavam no site publicado).
  A casca do login agora põe `defer` em todo `<script src>` do `<body>` sem defer/async/type.
- Batata não tem a classe `.motion`: lá o `hero3d.js` decide pelo `prefers-reduced-motion` e marca `.is-anim`;
  os caminhos são `assets/js/hero3d.js`, `assets/js/vendor/` e `assets/img/hero-batata-3d.webp`.

- **Login do site:** a tela de login (`scripts/login-shell.html`) abre a página com `document.write`, e o
  navegador não executa `<script type="module">` escrito assim. A casca recria os módulos com URL única
  quando a página termina de montar, e o `hero3d.js` procura o hero até ele existir e roda uma vez só
  (`window.__netzHero3d`). Testar sempre pelo login, em contexto novo (sem cache).
- CSP: não dá para injetar `<style>` nem script inline nem para testar; mudar estilos pelo `element.style`.
- Seletor `[class*=cookie]` esconde o `<html>`; use `section.cookie`.
- WhatsApp flutuante: ele usava `hero.offsetHeight` para aparecer; com o hero alto, use
  `Math.min(hero.offsetHeight, innerHeight)`.
- Conferir no navegador em 1440×900 e 390×844, quadro a quadro (`scrollTo` em frações da altura do hero).
