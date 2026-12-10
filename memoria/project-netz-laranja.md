# project-netz-laranja

> "Decisões da LP NETZ para citricultores (pasta netz-laranja/), baseada na LP de café"


LP NETZ para produtores de laranja (iniciada em 2026-11-12) em landingpages/netz-laranja/, usando a LP de café como base técnica (segurança, cookies, privacidade, simulador). Ver [[project-netz-cafe]].

Decisões do usuário (grilling):
- Paleta: roxo Netz #35247C na estrutura, laranja madura #F28C1E como destaque, verde-folha #3F7D2C de apoio, seções claras em tom de polpa (não usar o creme do café).
- Skills de design: impeccable como principal e design-taste-frontend como apoio (escolha do usuário para esta LP).
- Hero: montagem de vídeo com clipes do Pexels (pomar, laranjas no pé, colheita). Título: "Energia mais barata para o seu pomar de laranja."
- Animações: laranja que amadurece com o scroll + irrigação no "como funciona"; caixas de colheita enchendo no simulador; CTA final com pôr do sol atrás das fileiras do pomar.
- Simulador em caixas de 40,8 kg; padrão de R$ 5.000/mês, 10.000 caixas, caixa a R$ 28,33 (Cepea indústria, 11/11/2026).
- Textos: pouco conteúdo, focado em conversão; vocabulário do citricultor; não falar de greening nem de produtividade.
- Dados permitidos: metade dos pomares do cinturão é irrigada (Fundecitrus 2026); a irrigação pesa na seca, de junho a setembro.
- CTA para a jornada com utm_campaign=laranja; WhatsApp (31) 3268-9333.

Atualizações de 12/11/2026: o usuário mandou tirar a laranja em corte do hero ("muito esquisita"). O 3D (js/laranja3d.js + js/vendor/three) foi só um teste para o futuro: o usuário pediu para voltar ao 2D. A página usa uma ilustração SVG detalhada (casca com textura feTurbulence, folhas com nervuras, flor com estames) e o 3D ficou desligado, mas os arquivos continuam na pasta. Pendente: o verdict do revisor impeccable sobre a correção do simulador e o DESIGN.md.

**Why:** campanhas de Google Ads/SEO por cultura; a irrigação é a principal dor de energia do citricultor.
**How to apply:** manter o padrão (5 seções, simulador, LGPD) nas próximas LPs de cultura.

Hero 3D (23/11/2026): o vídeo do hero virou uma cena Three.js guiada pela rolagem: laranja no galho → cai na caixa de colheita de ripas, que enche → as laranjas voam inteiras para a cúpula do espremedor automático, que acende em amarelo NETZ → copo de suco entre duas laranjas inteiras. A laranja nunca aparece cortada. Sem rótulo acima dos títulos. js/vendor/three foi atualizado para 0.170 (o laranja3d.js antigo continua desligado). Backup em backups/netz-laranja-hero-video-2026-11-23/. Ver [[padrao-hero-3d]].
