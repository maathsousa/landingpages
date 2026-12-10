---
name: project-netz-black-friday
description: LP da campanha Black Friday NETZ 2026 (netz-black-friday/): 50% na primeira conta, público geral, hero 3D "conta pela metade", troca sozinha após 30/11
metadata:
  type: project
---

LP criada em 23/11/2026 com `/nova-lp` a partir da campanha que estava num pop-up de imagem na home de netzenergia.com.br
(`imagens/bf2026.png`, a mesma imagem que o usuário mandou). É a primeira LP por **campanha**, não por cultura.

**Campanha (texto exato, não inventar nada além disso):** "Black Friday NETZ — 50% de economia na sua primeira conta de energia".
Condições: i) Lei 14.300/2022, consumidores B Convencional em áreas atendidas; ii) parcela compensável da conta;
iii) só quem ainda não aderiu à GD compartilhada; iv) não cumulativa; v) sujeito a análise de perfil, contrato e disponibilidade;
vi) assinaturas entre 18/11/2026 e 30/11/2026. As condições aparecem na íntegra na seção "Tudo às claras".

**Decisões do usuário (entrevista):**
- Usar os 50% como a NETZ (exceção à regra "não citar %"), sempre com as condições e o prazo visíveis.
- Público geral como o site: casa, comércio, empresa e propriedade rural (B Convencional).
- Hero 3D "Do sol à conta" (desde 24/11/2026): conta de R$ 500 → usina solar (o sol acende as placas) → torre de
  transmissão com pulsos amarelos até uma casa e um comércio, que acendem → a conta ganha "BLACK FRIDAY −50%" e uma faixa
  de energia troca R$ 500 por R$ 250. Trilha: Conta · Usina · Rede · Metade. A primeira versão (guilhotina + moedas +
  cofrinho) foi recusada: "ficou esquisito".
- Paleta preto (#0E0B18) + roxo NETZ + amarelo #F0AC2F como a cor que age; seções claras no bege NETZ #F5F3EF.
- Skill de design: impeccable (escolhida por ser a da LP mais recente; o usuário não foi perguntado).

**Simulador:** conta mensal (R$ 100 a R$ 5.000, padrão R$ 500) → primeira conta = 50%; contas seguintes = 15%/mês;
primeiro ano = 50% + 11 × 15%. Nota de estimativa: parcela compensável, custo de disponibilidade, análise de perfil.

**Prazo automático:** `js/boot.js` marca `.bf-encerrada` depois de 30/11/2026 23h59 (Brasília). Aí `[data-bf]` some e
`[data-pos-bf]` aparece (título "Energia mais barata e segura. A NETZ tem.", simulador só com até 15%, aviso de campanha encerrada).
Contagem: "Faltam N dias" no hero e no final; no dia 30 vira "Último dia" / "Hoje". UTM `utm_campaign=black-friday-2026`.

**Seções:** hero 3D · como assinar (4 passos do site com linha que acende) · simulador · condições + FAQ (respostas do FAQ do site) ·
final com cidade e campo à noite acendendo as janelas + contagem.

**Why:** campanha de Black Friday da NETZ com prazo curto; anúncio amplo, não por cultura.
**How to apply:** depois de 30/11 a página continua no ar sem a promoção; para uma próxima campanha, copiar esta pasta e trocar
datas, textos `data-bf` e o fim em boot.js/main.js. Ver [[padrao-hero-3d]] e [[project-skill-nova-lp]].

**Página aberta (24/11/2026):** a pasta `netz-black-friday/` fica fora do login (`PUBLICAS` em `scripts/protect.mjs`) e é autossuficiente (caminhos relativos, fontes e scripts locais, `_headers`/`vercel.json`): dá para subir a pasta sozinha em qualquer hospedagem/domínio.

**Prazo estendido (24/11/2026, decisão do usuário):** a página passou a falar com quem perdeu a Black Friday: "Perdeu a Black Friday? Ainda dá para garantir 50% de economia na primeira conta." Mesmos 50% e mesmas condições, para assinaturas até 10/12/2026 (item vi das condições reescrito como prorrogação). `boot.js`/`main.js` usam o fim em 10/12/2026 23h59; UTM `black-friday-2026-prorrogada`. Depois de 10/12 a página troca sozinha para a versão sem promoção.

**No ar (25/11/2026):** https://blackfriday.netzenergia.com.br/ — Cloudflare Pages (conta paga da NETZ), subida por zip da pasta (`netz-black-friday.zip` na área de trabalho; refazer o zip a cada ajuste, caminhos com `/`). Ajustes pedidos nesse dia: sem animação no celular (≤899px só a imagem da conta; Three.js nem baixa), aba sem "Perdeu a Black", hero com "Faltam X dias para o fim da Black Friday NETZ", botão "Simule sua fatura" → #simulador, "consumidores Cemig…", contas seguintes "conforme proposta comercial", final começa com "A condição…", rodapé no padrão do site da NETZ (verde #2E8074 + barra #35247C, sem menu).
