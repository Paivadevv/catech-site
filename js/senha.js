/* ==========================================================================
   senha.js — utilitário de senha compartilhado por registro.html e login.html
   Guarda só o "hash" (SHA-256 com sal), nunca a senha em texto.
   ATENÇÃO: é uma demonstração acadêmica. Não substitui um sistema de login
   real (que valida no servidor e usa algoritmos próprios para senhas).
   ========================================================================== */
(function () {
  'use strict';

  function hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (b) {
      return ('0' + b.toString(16)).slice(-2);
    }).join('');
  }

  // Sal aleatório: faz duas pessoas com a mesma senha terem hashes diferentes
  function novoSalt() {
    var a = new Uint8Array(16);
    crypto.getRandomValues(a);
    return hex(a);
  }

  function hash(salt, senha) {
    if (!window.crypto || !crypto.subtle) return Promise.reject(new Error('sem-crypto'));
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + senha)).then(hex);
  }

  window.CatechSenha = { novoSalt: novoSalt, hash: hash };
})();
