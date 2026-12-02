/* ==========================================================================
   login.js — login SIMULADO (somente front-end, sem backend)
   Aceita (1) a conta de teste fixa e (2) membros cadastrados em registro.html,
   que ficam no localStorage deste navegador (senha só como hash).
   Em um sistema real a senha NUNCA fica no código: a validação é no servidor.
   ========================================================================== */
(function () {
  'use strict';

  var form = document.getElementById('form-login');
  if (!form) return;

  var DEMO = { email: 'aluno@exemplo.com', senha: 'Catech@2026' };   // [EXEMPLO] só para demonstração
  var email = document.getElementById('l-email');
  var senha = document.getElementById('l-senha');
  var feedback = document.getElementById('login-feedback');
  var toggle = document.getElementById('toggle-senha');

  /* ---------- volta do cadastro: avisa e já preenche o e-mail ---------- */
  try {
    var pre = sessionStorage.getItem('catech-prefill-email');
    if (pre) { email.value = pre; sessionStorage.removeItem('catech-prefill-email'); }
  } catch (e) { /* ignora */ }
  if (new URLSearchParams(location.search).get('cadastro') === 'ok') {
    feedback.classList.add('is-success');
    feedback.textContent = 'Cadastro concluído! Agora entre com o e-mail e a senha que você cadastrou.';
    (email.value ? senha : email).focus();
  }

  /* ---------- mostrar/ocultar senha (aria-pressed informa o estado) ---------- */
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

  /* ---------- autenticação: conta de teste ou membro cadastrado ---------- */
  function membros() {
    try { return JSON.parse(localStorage.getItem('catech-registros')) || []; }
    catch (e) { return []; }
  }
  // Devolve uma Promise: o membro (objeto com nome) se a senha confere, ou null
  function autenticar(e, s) {
    var mail = e.trim().toLowerCase();
    if (mail === DEMO.email && s === DEMO.senha) return Promise.resolve({ nome: 'Aluno de teste' });
    var m = membros().filter(function (r) { return r.email.toLowerCase() === mail && r.salt && r.hash; })[0];
    if (!m) return Promise.resolve(null);
    return CatechSenha.hash(m.salt, s).then(function (h) { return h === m.hash ? m : null; });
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
    autenticar(email.value, senha.value).then(function (m) {
      if (m) {
        feedback.classList.add('is-success');
        feedback.textContent = 'Login simulado com sucesso! Bem-vindo(a), ' + m.nome.split(' ')[0] + '. Em um sistema real você seria levado à área do membro.';
        form.reset();
        toggle.firstChild.textContent = 'Mostrar';
        senha.type = 'password';
      } else {
        feedback.classList.add('is-error');
        feedback.textContent = 'E-mail ou senha incorretos. Confira os dados ou cadastre-se.';
        senha.value = '';
        senha.focus();
      }
    }).catch(function () {
      feedback.classList.add('is-error');
      feedback.textContent = 'Este navegador não permite verificar a senha (precisa de https ou localhost).';
    });
    // role="alert" no contêiner faz o leitor de tela anunciar a mensagem
  });

  // Revalida o campo ao sair, para erro imediato e claro
  [email, senha].forEach(function (i) {
    i.addEventListener('blur', function () { if (i.value) validate(); });
  });
})();
