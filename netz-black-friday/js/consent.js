/* Aviso de cookies e preferências de consentimento (LGPD).
   - Necessários: sempre ativos (só guarda a escolha da pessoa, no próprio navegador).
   - Medição e marketing: desligados até a pessoa aceitar.
   - A escolha vale por 12 meses e pode ser mudada a qualquer momento pelo link "Preferências de cookies".

   TAG DO GOOGLE (GA4 G-101H3SE3LL): carrega em toda visita com o Consent Mode v2 (padrão "negado", definido em
   js/boot.js). Sem consentimento o Google só recebe sinais sem cookies; ao aceitar, passa a medir por completo.
   É o mesmo snippet gtag.js oficial, só que fora do HTML (a CSP não permite script inline).
   A CSP já libera os domínios do Google no index.html, na política e em _headers, vercel.json e .htaccess.
   Para usar um GTM no lugar ou junto, preencha GTM_ID abaixo (ex.: 'GTM-TSHJPG7M'). */
(function () {
  'use strict';

  var GA_ID = 'G-101H3SE3LL';      // tag do Google (GA4 / Google Ads)
  var GTM_ID = '';                 // vazio = não carrega GTM

  /* Tag do Google (gtag.js), equivalente ao snippet oficial */
  if (GA_ID) {
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(tag);
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
  }
  var CHAVE = 'netz_consentimento';
  var VERSAO = 1;                  // aumente se as categorias mudarem, para pedir o consentimento de novo
  var VALIDADE_DIAS = 365;

  var aviso = document.querySelector('[data-cookie-aviso]');
  var dialogo = document.querySelector('[data-cookie-dialogo]');
  if (!aviso || !dialogo) return;
  var chkMedicao = dialogo.querySelector('[data-cookie="medicao"]');
  var chkMarketing = dialogo.querySelector('[data-cookie="marketing"]');

  function ler() {
    try {
      var s = JSON.parse(localStorage.getItem(CHAVE));
      if (!s || s.v !== VERSAO) return null;
      if (Date.now() - s.em > VALIDADE_DIAS * 864e5) return null;
      return s;
    } catch (e) { return null; }
  }

  function gravar(medicao, marketing) {
    var s = { v: VERSAO, medicao: !!medicao, marketing: !!marketing, em: Date.now() };
    try { localStorage.setItem(CHAVE, JSON.stringify(s)); } catch (e) { /* navegação privada: vale só nesta visita */ }
    aplicar(s);
    fecharAviso();
  }

  var gtmCarregado = false;
  function aplicar(s) {
    window.gtag('consent', 'update', {
      analytics_storage: s.medicao ? 'granted' : 'denied',
      ad_storage: s.marketing ? 'granted' : 'denied',
      ad_user_data: s.marketing ? 'granted' : 'denied',
      ad_personalization: s.marketing ? 'granted' : 'denied'
    });
    window.dataLayer.push({ event: 'consentimento_atualizado', medicao: s.medicao, marketing: s.marketing });
    if (GTM_ID && (s.medicao || s.marketing) && !gtmCarregado) {
      gtmCarregado = true;
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      var sc = document.createElement('script');
      sc.async = true;
      sc.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM_ID);
      document.head.appendChild(sc);
    }
  }

  function abrirAviso() {
    aviso.hidden = false;
    document.documentElement.classList.add('tem-aviso-cookie');
    requestAnimationFrame(function () { aviso.classList.add('is-visivel'); });
  }
  function fecharAviso() {
    aviso.classList.remove('is-visivel');
    document.documentElement.classList.remove('tem-aviso-cookie');
    setTimeout(function () { aviso.hidden = true; }, 250);
  }

  function abrirPreferencias() {
    var s = ler();
    chkMedicao.checked = s ? s.medicao : false;
    chkMarketing.checked = s ? s.marketing : false;
    if (typeof dialogo.showModal === 'function') dialogo.showModal(); else dialogo.setAttribute('open', '');
  }
  function fecharPreferencias() {
    if (typeof dialogo.close === 'function') dialogo.close(); else dialogo.removeAttribute('open');
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cookie-acao]');
    if (!b) return;
    var acao = b.getAttribute('data-cookie-acao');
    if (acao === 'aceitar') { gravar(true, true); fecharPreferencias(); }
    else if (acao === 'recusar') { gravar(false, false); fecharPreferencias(); }
    else if (acao === 'personalizar') { e.preventDefault(); abrirPreferencias(); }
    else if (acao === 'salvar') { gravar(chkMedicao.checked, chkMarketing.checked); fecharPreferencias(); }
    else if (acao === 'fechar') { fecharPreferencias(); }
  });
  /* clicar fora do conteúdo fecha o diálogo sem decidir nada */
  dialogo.addEventListener('click', function (e) { if (e.target === dialogo) fecharPreferencias(); });

  var atual = ler();
  if (atual) aplicar(atual); else abrirAviso();
})();
