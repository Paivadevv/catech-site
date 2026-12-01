/* ==========================================================================
   search.js — busca por texto + filtro por categoria nos cartões
   Ignora acentos e maiúsculas. Anuncia o total de resultados (aria-live).
   ========================================================================== */
(function () {
  'use strict';

  var form = document.getElementById('form-busca');
  if (!form) return;

  var input = document.getElementById('busca-texto');
  var select = document.getElementById('busca-categoria');
  var status = document.getElementById('busca-status');
  var empty = document.getElementById('sem-resultado');
  var clear = document.getElementById('limpar-busca');
  var cards = Array.prototype.slice.call(document.querySelectorAll('#lista-cartoes .card'));

  // "Música" -> "musica": remove acentos e põe em minúsculas
  function normalize(s) {
    return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  // Texto pesquisável de cada cartão: conteúdo visível + palavras-chave
  var index = cards.map(function (c) {
    return normalize(c.textContent + ' ' + (c.dataset.keywords || ''));
  });

  function filter() {
    var terms = normalize(input.value).split(/\s+/).filter(Boolean); // todas as palavras devem aparecer
    var cat = select.value;
    var shown = 0;

    cards.forEach(function (card, i) {
      var okCat = cat === 'todas' || card.dataset.category === cat;
      var okText = terms.every(function (t) { return index[i].indexOf(t) !== -1; });
      var visible = okCat && okText;
      card.hidden = !visible;
      if (visible) shown++;
    });

    empty.hidden = shown !== 0;
    status.textContent = shown === 0 ? 'Nenhum resultado.' :
      shown === 1 ? '1 cartão encontrado.' : shown + ' cartões encontrados.';
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); filter(); });
  input.addEventListener('input', filter);
  select.addEventListener('change', filter);
  clear.addEventListener('click', function () {
    input.value = ''; select.value = 'todas'; filter(); input.focus();
  });

  filter(); // estado inicial: mostra tudo
})();
