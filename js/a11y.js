/* ==========================================================================
   a11y.js — painel de acessibilidade
   Recursos: tema (auto/claro/escuro), tamanho da fonte, alto contraste,
   reduzir animações. Tudo é salvo no localStorage e reaplicado em cada página.
   Roda no <head> (sem defer) para aplicar o tema antes da primeira pintura.
   ========================================================================== */
(function () {
  'use strict';

  var KEY = 'catech-a11y';
  var FS_MIN = 0.875, FS_MAX = 1.5, FS_STEP = 0.125; // 87,5% … 150%
  var root = document.documentElement;
  var mqDark = window.matchMedia('(prefers-color-scheme: dark)');
  var mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- estado ---------- */
  var defaults = { theme: 'auto', fs: 1, contrast: false, motion: null };
  // motion: null = seguir o sistema; true = reduzir; false = permitir

  function load() {
    try {
      return Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY)) || {});
    } catch (e) { return Object.assign({}, defaults); } // localStorage bloqueado ou JSON inválido
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignora */ }
  }
  var state = load();

  /* ---------- aplicar no <html> ---------- */
  function apply() {
    var theme = state.theme === 'auto' ? (mqDark.matches ? 'dark' : 'light') : state.theme;
    root.setAttribute('data-theme', theme);
    if (state.contrast) root.setAttribute('data-contrast', 'high'); else root.removeAttribute('data-contrast');
    root.style.setProperty('--fs', state.fs);
    var reduce = state.motion === null ? mqMotion.matches : state.motion;
    if (reduce) root.setAttribute('data-motion', 'reduce'); else root.removeAttribute('data-motion');
    document.dispatchEvent(new CustomEvent('a11y:change', { detail: { reduceMotion: reduce } }));
  }
  apply();
  // Se o sistema mudar de tema/animação e o usuário estiver em "automático", acompanha
  mqDark.addEventListener('change', function () { if (state.theme === 'auto') apply(); });
  mqMotion.addEventListener('change', function () { if (state.motion === null) apply(); });

  /* ---------- construir o painel (após o DOM carregar) ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.getElementById('a11y-toggle');
    if (!toggle) return;

    var panel = document.createElement('div');
    panel.className = 'a11y-panel';
    panel.id = 'painel-a11y';
    panel.hidden = true;
    panel.setAttribute('role', 'group');
    panel.setAttribute('aria-label', 'Opções de acessibilidade');
    panel.innerHTML =
      '<fieldset><legend>Tema</legend><div class="a11y-row">' +
        '<label class="radio"><input type="radio" name="tema" value="auto"> Automático</label>' +
        '<label class="radio"><input type="radio" name="tema" value="light"> Claro</label>' +
        '<label class="radio"><input type="radio" name="tema" value="dark"> Escuro</label>' +
      '</div></fieldset>' +
      '<div><span id="fonte-rotulo" style="font-weight:700">Tamanho da fonte</span>' +
        '<div class="a11y-row" role="group" aria-labelledby="fonte-rotulo">' +
          '<button type="button" class="btn" id="fonte-menos" aria-label="Diminuir fonte">A−</button>' +
          '<span id="fonte-valor" role="status" aria-live="polite"></span>' +
          '<button type="button" class="btn" id="fonte-mais" aria-label="Aumentar fonte">A+</button>' +
        '</div></div>' +
      '<div class="a11y-row">' +
        '<label class="check"><input type="checkbox" id="opt-contraste"> Alto contraste</label>' +
        '<label class="check"><input type="checkbox" id="opt-motion"> Reduzir animações</label>' +
      '</div>' +
      '<div class="a11y-row"><button type="button" class="btn btn--ghost" id="a11y-reset">Restaurar padrão</button></div>';
    toggle.insertAdjacentElement('afterend', panel);

    var radios = panel.querySelectorAll('input[name="tema"]');
    var cContrast = panel.querySelector('#opt-contraste');
    var cMotion = panel.querySelector('#opt-motion');
    var fsValue = panel.querySelector('#fonte-valor');

    // reflete o estado nos controles
    function sync() {
      radios.forEach(function (r) { r.checked = r.value === state.theme; });
      cContrast.checked = state.contrast;
      cMotion.checked = state.motion === null ? mqMotion.matches : state.motion;
      fsValue.textContent = Math.round(state.fs * 100) + '%';
      panel.querySelector('#fonte-menos').disabled = state.fs <= FS_MIN;
      panel.querySelector('#fonte-mais').disabled = state.fs >= FS_MAX;
    }
    function update() { save(); apply(); sync(); }

    radios.forEach(function (r) {
      r.addEventListener('change', function () { state.theme = r.value; update(); });
    });
    cContrast.addEventListener('change', function () { state.contrast = cContrast.checked; update(); });
    cMotion.addEventListener('change', function () { state.motion = cMotion.checked; update(); });
    panel.querySelector('#fonte-menos').addEventListener('click', function () {
      state.fs = Math.max(FS_MIN, +(state.fs - FS_STEP).toFixed(3)); update();
    });
    panel.querySelector('#fonte-mais').addEventListener('click', function () {
      state.fs = Math.min(FS_MAX, +(state.fs + FS_STEP).toFixed(3)); update();
    });
    panel.querySelector('#a11y-reset').addEventListener('click', function () {
      state = Object.assign({}, defaults); update();
    });

    // abrir/fechar painel (disclosure); Esc fecha e devolve o foco ao botão
    function setOpen(open) {
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    }
    toggle.addEventListener('click', function () { setOpen(panel.hidden); });
    panel.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { setOpen(false); toggle.focus(); }
    });

    sync();
  });
})();
