/* ==========================================================================
   carousel.js — carrossel do hero
   Setas, indicadores, teclado (← →), botão de pausa. Rotação automática só se
   o usuário NÃO pediu "reduzir movimento"; pausa ao focar/passar o mouse.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.getElementById('carrossel');
  if (!root) return;

  var slides = Array.prototype.slice.call(root.querySelectorAll('.carousel__slide'));
  var dotsBox = root.querySelector('.carousel__dots');
  var pauseBtn = root.querySelector('[data-carousel="pause"]');
  var INTERVAL = 6000;
  var current = 0, timer = null;
  var userPaused = document.documentElement.getAttribute('data-motion') === 'reduce';
  var hoverOrFocus = false;

  // Cria um botão-indicador por slide
  var dots = slides.map(function (_, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'carousel__dot';
    b.setAttribute('aria-label', 'Ir para o slide ' + (i + 1));
    b.addEventListener('click', function () { show(i); });
    dotsBox.appendChild(b);
    return b;
  });

  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, n) { s.hidden = n !== current; });
    dots.forEach(function (d, n) {
      if (n === current) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
  }

  // Quando está rodando sozinho o leitor de tela NÃO deve anunciar (off);
  // quando o controle é manual, anuncia a troca (polite).
  function updateState() {
    var running = !userPaused && !hoverOrFocus;
    root.setAttribute('aria-live', running ? 'off' : 'polite');
    clearInterval(timer);
    if (running) timer = setInterval(function () { show(current + 1); }, INTERVAL);
    pauseBtn.textContent = userPaused ? '▶' : '⏸';
    pauseBtn.setAttribute('aria-label', userPaused ? 'Retomar rotação automática' : 'Pausar rotação automática');
  }

  root.querySelector('[data-carousel="prev"]').addEventListener('click', function () { show(current - 1); });
  root.querySelector('[data-carousel="next"]').addEventListener('click', function () { show(current + 1); });
  pauseBtn.addEventListener('click', function () { userPaused = !userPaused; updateState(); });

  // Teclado: setas quando o foco está dentro do carrossel
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { show(current - 1); }
    else if (e.key === 'ArrowRight') { show(current + 1); }
  });

  // Pausa temporária com mouse ou foco (WCAG 2.2.2)
  root.addEventListener('mouseenter', function () { hoverOrFocus = true; updateState(); });
  root.addEventListener('mouseleave', function () { hoverOrFocus = root.contains(document.activeElement); updateState(); });
  root.addEventListener('focusin', function () { hoverOrFocus = true; updateState(); });
  root.addEventListener('focusout', function () {
    hoverOrFocus = false; updateState();
  });

  // Reage à preferência "reduzir animações" (sistema ou painel)
  document.addEventListener('a11y:change', function (e) {
    userPaused = e.detail.reduceMotion;
    updateState();
  });

  show(0);
  updateState();
})();
