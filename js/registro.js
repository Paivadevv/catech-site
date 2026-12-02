/* ==========================================================================
   registro.js — cadastro de membros e "banco de dados" simples (registro.html)
   Guarda uma lista de registros em localStorage (só neste navegador).
   Operações: criar (com senha em hash), listar, apagar um, apagar todos e CSV.
   Se a página foi aberta com ?voltar=login, depois do cadastro volta ao login.
   ========================================================================== */
(function () {
  'use strict';

  var KEY = 'catech-registros';
  var form = document.getElementById('form-registro');
  if (!form) return;

  var feedback = document.getElementById('registro-feedback');
  var tabela = document.getElementById('tabela');
  var corpo = document.getElementById('corpo');
  var vazio = document.getElementById('vazio');
  var contagem = document.getElementById('contagem');
  var btnRegistrar = document.getElementById('btn-registrar');
  var voltarAoLogin = new URLSearchParams(location.search).get('voltar') === 'login';

  /* ---------- "banco": ler e gravar a lista ---------- */
  function ler() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (e) { return []; }                       // JSON inválido ou localStorage bloqueado
  }
  function gravar(lista) {
    try { localStorage.setItem(KEY, JSON.stringify(lista)); return true; }
    catch (e) { return false; }                    // sem espaço ou bloqueado
  }

  /* ---------- validação ---------- */
  var regras = {
    nome: function (v) { return v.trim().length < 3 ? 'Informe o nome (mínimo de 3 letras).' : ''; },
    email: function (v, lista) {
      if (!v.trim()) return 'Informe o e-mail.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return 'Digite um e-mail válido, como nome@exemplo.com.';
      var igual = lista.some(function (r) { return r.email.toLowerCase() === v.trim().toLowerCase(); });
      return igual ? 'Este e-mail já está cadastrado. Use a página de login.' : '';
    },
    curso: function (v) { return v.trim() ? '' : 'Informe o curso.'; },
    senha: function (v) { return v.length < 8 ? 'A senha precisa ter pelo menos 8 caracteres.' : ''; },
    confirmar: function (v) {
      if (!v) return 'Repita a senha.';
      return v !== form.elements.senha.value ? 'As senhas não são iguais.' : '';
    }
  };
  function mostrarErro(input, msg) {
    var out = document.getElementById(input.id + '-erro');
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    out.textContent = msg; out.hidden = !msg;
  }

  /* ---------- tela: desenha a tabela (textContent evita injeção de HTML) ---------- */
  function desenhar() {
    var lista = ler();
    corpo.textContent = '';
    lista.forEach(function (r) {
      var tr = document.createElement('tr');
      [r.nome, r.email, r.curso, new Date(r.criadoEm).toLocaleDateString('pt-BR')].forEach(function (txt) {
        var td = document.createElement('td'); td.textContent = txt; tr.appendChild(td);
      });
      var tdAcao = document.createElement('td');
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn btn--ghost'; b.textContent = 'Apagar';
      b.setAttribute('aria-label', 'Apagar o registro de ' + r.nome);
      b.addEventListener('click', function () { apagar(r.id, r.nome); });
      tdAcao.appendChild(b); tr.appendChild(tdAcao);
      corpo.appendChild(tr);
    });
    contagem.textContent = '(' + lista.length + ')';
    tabela.hidden = lista.length === 0;
    vazio.hidden = lista.length !== 0;
  }

  function aviso(msg, tipo) {
    feedback.className = 'form-feedback is-' + tipo;
    feedback.textContent = msg;
  }

  /* ---------- criar ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var lista = ler(), primeiro = null;
    ['nome', 'email', 'curso', 'senha', 'confirmar'].forEach(function (campo) {
      var input = form.elements[campo];
      var msg = regras[campo](input.value, lista);
      mostrarErro(input, msg);
      if (msg && !primeiro) primeiro = input;
    });
    if (primeiro) { aviso('Corrija os campos destacados.', 'error'); primeiro.focus(); return; }

    btnRegistrar.disabled = true;                  // evita envio duplo
    var salt = CatechSenha.novoSalt();
    CatechSenha.hash(salt, form.senha.value).then(function (hash) {
      var registro = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        nome: form.nome.value.trim(),
        email: form.email.value.trim(),
        curso: form.curso.value.trim(),
        salt: salt, hash: hash,                    // a senha em si nunca é guardada
        criadoEm: new Date().toISOString()
      };
      lista.push(registro);
      if (!gravar(lista)) { aviso('Não foi possível salvar (armazenamento bloqueado ou cheio).', 'error'); btnRegistrar.disabled = false; return; }
      form.reset();
      desenhar();

      if (voltarAoLogin) {
        // E-mail vai por sessionStorage (e não pela URL) para preencher o login
        try { sessionStorage.setItem('catech-prefill-email', registro.email); } catch (err) { /* ignora */ }
        aviso('Cadastro concluído! Voltando para o login…', 'success');
        var a = document.createElement('a');
        a.href = 'login.html?cadastro=ok'; a.textContent = ' Ir para o login agora';
        feedback.appendChild(a);
        setTimeout(function () { location.href = 'login.html?cadastro=ok'; }, 2500);
      } else {
        aviso('Cadastrado! Total: ' + lista.length + '.', 'success');
        btnRegistrar.disabled = false;
        form.nome.focus();
      }
    }).catch(function () {
      aviso('Este navegador não permite proteger a senha (precisa de https ou localhost). Tente em outro navegador.', 'error');
      btnRegistrar.disabled = false;
    });
  });

  /* ---------- apagar ---------- */
  function apagar(id, nome) {
    if (!window.confirm('Apagar o registro de ' + nome + '?')) return;
    gravar(ler().filter(function (r) { return r.id !== id; }));
    aviso('Registro apagado.', 'success');
    desenhar();
  }
  document.getElementById('limpar').addEventListener('click', function () {
    if (!ler().length) return;
    if (!window.confirm('Apagar TODOS os registros deste navegador? Não dá para desfazer.')) return;
    gravar([]);
    aviso('Todos os registros foram apagados.', 'success');
    desenhar();
  });

  /* ---------- exportar CSV (sem senha nem hash) ---------- */
  function celula(v) {
    v = String(v);
    if (/^[=+\-@]/.test(v)) v = "'" + v;           // evita fórmulas ao abrir no Excel
    return '"' + v.replace(/"/g, '""') + '"';
  }
  document.getElementById('exportar').addEventListener('click', function () {
    var lista = ler();
    if (!lista.length) { aviso('Nada para exportar.', 'error'); return; }
    var linhas = [['Nome', 'E-mail', 'Curso', 'Data']].concat(lista.map(function (r) {
      return [r.nome, r.email, r.curso, new Date(r.criadoEm).toLocaleString('pt-BR')];
    })).map(function (l) { return l.map(celula).join(';'); });
    var blob = new Blob(['﻿' + linhas.join('\r\n')], { type: 'text/csv;charset=utf-8' }); // BOM: acentos no Excel
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'registros-catech.csv';
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(a.href);
    aviso('CSV exportado (' + lista.length + ' registros).', 'success');
  });

  desenhar();
})();
