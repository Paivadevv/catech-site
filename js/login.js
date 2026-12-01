/* ==========================================================================
   login.js — login SIMULADO (somente front-end, sem backend)
   Conta de teste fixa abaixo é só para demonstração acadêmica [EXEMPLO].
   Em um sistema real a senha NUNCA fica no código: a validação é no servidor.
   ========================================================================== */
(function () {
  'use strict';

  var form = document.getElementById('form-login');
  if (!form) return;

  var DEMO = { email: 'aluno@exemplo.com', senha: 'Catech@2026' };
  var email = document.getElementById('l-email');
  var senha = document.getElementById('l-senha');
  var feedback = document.getElementById('login-feedback');
  var toggle = document.getElementById('toggle-senha');

  // Mostrar/ocultar senha; aria-pressed informa o estado ao leitor de tela
  toggle.addEventListener('click', function () {
    var show = senha.type === 'password';
    senha.type = show ? 'text' : 'password';
    toggle.setAttribute('aria-pressed', String(show));
    toggle.firstChild.textContent = show ? 'Ocultar' : 'Mostrar';
  });

  function showError(input, msg) {
    var out = document.getElementById(input.id + '-erro');
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    out.textContent = msg;
    out.hidden = !msg;
  }

  function validate() {
    var e = email.value.trim(), s = senha.value, bad = null;
    var eMsg = !e ? 'Informe seu e-mail.' :
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) ? 'Digite um e-mail válido, como nome@exemplo.com.' : '';
    var sMsg = !s ? 'Informe sua senha.' : s.length < 8 ? 'A senha tem pelo menos 8 caracteres.' : '';
    showError(email, eMsg);
    showError(senha, sMsg);
    if (eMsg) bad = email; else if (sMsg) bad = senha;
    return bad;
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    feedback.className = 'form-feedback';
    feedback.textContent = '';

    var bad = validate();
    if (bad) {
      feedback.classList.add('is-error');
      feedback.textContent = 'Corrija os campos destacados para continuar.';
      bad.focus();
      return;
    }
    if (email.value.trim().toLowerCase() === DEMO.email && senha.value === DEMO.senha) {
      feedback.classList.add('is-success');
      feedback.textContent = 'Login simulado com sucesso! Em um sistema real você seria levado à área do aluno.';
      form.reset();
      toggle.firstChild.textContent = 'Mostrar';
      senha.type = 'password';
    } else {
      feedback.classList.add('is-error');
      feedback.textContent = 'E-mail ou senha incorretos. Confira os dados e tente de novo.';
      senha.value = '';
      senha.focus();
    }
    // role="alert" no contêiner faz o leitor de tela anunciar a mensagem
  });

  // Revalida o campo ao sair, para erro imediato e claro
  [email, senha].forEach(function (i) {
    i.addEventListener('blur', function () { if (i.value) validate(); });
  });
})();
