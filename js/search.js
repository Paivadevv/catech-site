/* ==========================================================================
   search.js — busca por palavra + filtro por seção
   Itens pesquisáveis: elementos .item (cada um com data-category).
   Seções [data-group] sem nenhum item visível são escondidas durante a busca.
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
  var items = Array.prototype.slice.call(document.querySelectorAll('.item'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('[data-group]'));

  // "Música" -> "musica": remove acentos e põe em minúsculas
  function normalize(s) {
    return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  // Texto pesquisável: conteúdo visível + palavras-chave
  var index = items.map(function (el) {
    return normalize(el.textContent + ' ' + (el.dataset.keywords || ''));
  });

  function filter() {
    var terms = normalize(input.value).split(/\s+/).filter(Boolean); // todas as palavras devem aparecer
    var cat = select.value;
    var active = terms.length > 0 || cat !== 'todas';
    var shown = 0;

    items.forEach(function (el, i) {
      var okCat = cat === 'todas' || el.dataset.category === cat;
      var okText = terms.every(function (t) { return index[i].indexOf(t) !== -1; });
      var visible = okCat && okText;
      el.hidden = !visible;
      if (visible) shown++;
    });

    // Esconde seções vazias só quando há busca ativa
    groups.forEach(function (g) {
      var has = g.querySelector('.item:not([hidden])');
      g.hidden = active && !has;
    });

    empty.hidden = shown !== 0;
    status.textContent = !active ? '' :
      shown === 0 ? 'Nenhum resultado.' :
      shown === 1 ? '1 item encontrado.' : shown + ' itens encontrados.';
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); filter(); });
  input.addEventListener('input', filter);
  select.addEventListener('change', filter);
  clear.addEventListener('click', function () {
    input.value = ''; select.value = 'todas'; filter(); input.focus();
  });

  filter();
})();
