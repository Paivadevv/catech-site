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
    var desktop = window.matchMedia('(min-width: 48rem)');

    // No desktop o menu sempre aparece; no celular depende do botão.
    function syncMenu() {
      if (desktop.matches) { menu.hidden = false; }
      else { menu.hidden = btn.getAttribute('aria-expanded') !== 'true'; }
    }
    function setMenu(open) {
      btn.setAttribute('aria-expanded', String(open));
      syncMenu();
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
