/* ==========================================================================
   main.js — menu hambúrguer, ano do rodapé e formulário de contato
   (carregado em index.html e login.html; cada bloco só roda se o elemento existir)
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- ano no rodapé ---------- */
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- menu hambúrguer ---------- */
  var btn = document.getElementById('menu-toggle');
  var menu = document.getElementById('menu-principal');
  if (btn && menu) {
    var desktop = window.matchMedia('(min-width: 72rem)');

    // No desktop o menu fica em linha no cabeçalho; no celular é uma folha em tela cheia.
    function syncMenu() {
      var open = btn.getAttribute('aria-expanded') === 'true';
      if (desktop.matches) { menu.hidden = false; open = false; btn.setAttribute('aria-expanded', 'false'); }
      else { menu.hidden = !open; }
      document.body.classList.toggle('menu-open', open && !desktop.matches); // trava a rolagem do fundo
    }
    function setMenu(open) {
      btn.setAttribute('aria-expanded', String(open));
      syncMenu();
      if (open) { var first = menu.querySelector('a'); if (first) first.focus(); }
    }
    btn.addEventListener('click', function () {
      setMenu(btn.getAttribute('aria-expanded') !== 'true');
    });
    // Esc fecha o menu e volta o foco ao botão
    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !desktop.matches) { setMenu(false); btn.focus(); }
    });
    // Clicar em um link fecha o menu no celular
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a') && !desktop.matches) setMenu(false);
    });
    desktop.addEventListener('change', syncMenu);
    syncMenu();
  }

  /* ---------- cabeçalho: encolhe ao rolar e informa sua altura ao CSS ---------- */
  var header = document.querySelector('.masthead');
  if (header) {
    var setH = function () { document.documentElement.style.setProperty('--hh', header.offsetHeight + 'px'); };
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
      setH();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', setH);
    header.addEventListener('transitionend', setH); // altura final depois que a faixa recolhe
    onScroll();
  }

  /* ---------- sumário: marca no menu a seção que está na tela ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('#menu-principal a[href^="#"]'));
  if (links.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -60% 0px' }); // seção que cruza a faixa central da tela
    links.forEach(function (a) {
      var s = document.querySelector(a.getAttribute('href'));
      if (s) spy.observe(s);
    });
  }

  /* ---------- revelação suave ao rolar (só se o movimento é permitido) ---------- */
  var noMotion = document.documentElement.getAttribute('data-motion') === 'reduce';
  if (!noMotion && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('.section__head, .story, .agenda li, .news article, .roll li, .steps li');
    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); rev.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach(function (t) {
      // elementos já visíveis na carga ficam como estão; só os de baixo ganham a animação
      if (t.getBoundingClientRect().top > window.innerHeight) { t.classList.add('will-reveal'); rev.observe(t); }
    });
  }

  /* ---------- formulário de contato ---------- */
  var form = document.getElementById('form-contato');
  if (form) {
    var feedback = document.getElementById('contato-feedback');

    // Regras de validação: devolve mensagem de erro ou '' se estiver ok
    var rules = {
      nome: function (v) {
        if (!v.trim()) return 'Informe seu nome.';
        if (v.trim().length < 3) return 'O nome precisa ter pelo menos 3 letras.';
        return '';
      },
      email: function (v) {
        if (!v.trim()) return 'Informe seu e-mail.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return 'Digite um e-mail válido, como nome@exemplo.com.';
        return '';
      },
      assunto: function (v) { return v.trim() ? '' : 'Informe o assunto.'; },
      mensagem: function (v) {
        if (!v.trim()) return 'Escreva sua mensagem.';
        if (v.trim().length < 10) return 'A mensagem precisa ter pelo menos 10 caracteres.';
        return '';
      }
    };

    // Mostra/esconde o erro de um campo e marca aria-invalid
    function showError(input, msg) {
      var out = document.getElementById(input.id + '-erro');
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      out.textContent = msg;
      out.hidden = !msg;
    }
    function check(input) {
      var msg = rules[input.name](input.value);
      showError(input, msg);
      return msg;
    }

    // Valida ao sair do campo; depois que há erro, revalida enquanto digita
    form.querySelectorAll('.input').forEach(function (input) {
      input.addEventListener('blur', function () { check(input); });
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') check(input);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      feedback.className = 'form-feedback';
      var firstInvalid = null, count = 0;
      form.querySelectorAll('.input').forEach(function (input) {
        if (check(input)) { count++; if (!firstInvalid) firstInvalid = input; }
      });
      if (firstInvalid) {
        // aria-live anuncia o resumo; foco vai ao primeiro campo com erro
        feedback.classList.add('is-error');
        feedback.textContent = count === 1 ? 'Há 1 campo para corrigir.' : 'Há ' + count + ' campos para corrigir.';
        firstInvalid.focus();
        return;
      }
      // Sucesso SIMULADO: nada é enviado
      var nome = form.nome.value.trim().split(' ')[0];
      form.reset();
      feedback.classList.add('is-success');
      feedback.textContent = 'Obrigado, ' + nome + '! Mensagem recebida (simulação — nada foi enviado). Quack! 🦆';
      feedback.focus();
    });
  }
})();
