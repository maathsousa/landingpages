/* Link de parceiro/campanha gerado no sistema da NETZ.
   Quem chega por <página>/link/CODIGO (ou <página>/?link=CODIGO) vê a página normal, e todos os botões
   "Quero energia NETZ" passam a levar para https://www.netzenergia.com.br/jornada-do-cliente/link/CODIGO.
   O código fica guardado na aba (sessionStorage), então continua valendo depois do login ou ao navegar.
   No GitHub Pages quem trata /link/CODIGO é o 404.html da raiz; em domínio próprio, o _redirects/vercel.json/.htaccess. */
(function () {
  'use strict';
  var CHAVE = 'netz_link:' + location.pathname.replace(/\/link\/[^/]*\/?$/, '/').replace(/[^/]*$/, '');
  var VALIDO = /^[^\/?#<>"'\s]{1,100}$/; // qualquer código do sistema: letras, números, nomes...
  var codigo = null;

  var pelaRota = location.pathname.match(/\/link\/([^/]+)\/?$/);
  var pelaUrl = new URLSearchParams(location.search).get('link');
  try { codigo = (pelaRota && decodeURIComponent(pelaRota[1])) || pelaUrl || sessionStorage.getItem(CHAVE); } catch (e) { codigo = pelaUrl; }
  if (!codigo || !VALIDO.test(codigo)) return;
  try { sessionStorage.setItem(CHAVE, codigo); } catch (e) { /* navegação privada: vale só nesta visita */ }

  /* tira o ?link= do endereço, sem recarregar (o código já está guardado) */
  if (pelaUrl) {
    var limpa = new URL(location.href);
    limpa.searchParams.delete('link');
    history.replaceState(history.state, '', limpa.pathname + limpa.search + limpa.hash);
  }

  var destino = 'https://www.netzenergia.com.br/jornada-do-cliente/link/' + encodeURIComponent(codigo);
  function troca() {
    document.querySelectorAll('a[href^="https://www.netzenergia.com.br/jornada-do-cliente"]').forEach(function (a) {
      a.setAttribute('href', destino);
    });
  }
  /* Roda já e repete por alguns segundos: depois dos scripts que montam os links com UTM e também nas páginas
     abertas pela tela de login, onde DOMContentLoaded/load nem sempre disparam. */
  troca();
  [0, 150, 500, 1200, 2500, 5000].forEach(function (ms) { setTimeout(troca, ms); });
  document.addEventListener('DOMContentLoaded', troca);
  window.addEventListener('load', troca);
})();
