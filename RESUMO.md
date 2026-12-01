# Resumo do chat – Site do CATECH (protótipo acadêmico)

Projeto Final de Desenvolvimento de Interfaces (CEUB, 2/2026).

## Links
- Site publicado: https://paivadevv.github.io/catech-site/
- Repositório: https://github.com/Paivadevv/catech-site
- Pasta local: `C:\Users\super\catech-site`

## Como o trabalho foi feito
1. Propus a arquitetura e a paleta com a tabela de contraste WCAG (razões calculadas com a fórmula, não estimadas) e esperei o OK.
2. Escrevi o site completo: CSS puro com variáveis, JS puro em módulos comentados.
3. Testei por script no navegador embutido e corrigi a altura das imagens do carrossel.
4. Fiz 8 commits locais, um por grupo de arquivos.
5. Troquei o autor dos commits para o e-mail noreply do GitHub antes de publicar, para não expor o e-mail pessoal.
6. Você criou o repositório; liguei o GitHub Pages (branch `main`, raiz) e conferi que os arquivos respondem 200.

## O que o site tem
- Cabeçalho com logo, navegação, menu hambúrguer no celular e botão de acessibilidade.
- Carrossel com setas, indicadores, teclado, pausa e respeito a `prefers-reduced-motion`.
- Cartões (sobre, missão, diretoria, eventos, notícias, como participar, benefícios).
- Busca por texto e categoria, sem diferenciar acentos, com mensagem de "nenhum resultado".
- Formulário de contato validado, com erros em `aria-live` e confirmação simulada.
- `login.html` simulado: validação, mostrar/ocultar senha, erros claros. Conta de teste [EXEMPLO]: `aluno@exemplo.com` / `Catech@2026`.
- Painel de acessibilidade: tema (auto/claro/escuro), fonte, alto contraste, reduzir animações, salvo no `localStorage`.
- Rodapé com Instagram, contato e links úteis.

## Estrutura
```
index.html  login.html  README.md  RESUMO.md
css/style.css
js/a11y.js  main.js  carousel.js  search.js  login.js
assets/img/logo-pato.png  placeholder-pato.svg  slide-1..3.svg
```

## Commits
```
chore: estrutura de pastas, README e assets
feat(css): tokens de cor, temas claro/escuro/alto contraste e componentes
feat: index.html semântico com header, hero, cartões, contato e rodapé
feat(js): painel de acessibilidade com localStorage
feat(js): carrossel acessível
feat(js): busca e filtro dos cartões
feat(js): menu hambúrguer e formulário de contato validado
feat: login simulado com validação e mostrar/ocultar senha
```
Ficaram de fora `docs:` e `fix:` (pós-Lighthouse), porque ainda não houve ajuste a fazer.

## Contraste (resumo)
Amarelo (#FFD60A) e laranja (#FF8A3D) reprovam em texto sobre branco (1,41:1 e 2,35:1), então só são usados como fundo de botão com texto escuro, destaque sobre azul/preto ou decoração. Os pares usados passam em AA ou AAA nos temas claro, escuro e alto contraste. A tabela completa está no `README.md`.

## Pendências suas
- Rodar o **Lighthouse** (Acessibilidade ≥ 95) no Chrome, na URL publicada, e anotar a nota.
- Fazer o **teste só com teclado** (Tab, Shift+Tab, Enter, Esc, setas).
- **Não testados:** zoom de 400% e leitor de tela (NVDA).
- Trocar tudo que está como `[EXEMPLO]`: diretoria, eventos, notícias, e-mail, perfil do Instagram (hoje aponta para `https://www.instagram.com/`).
- Trocar os slides SVG por fotos reais (WebP), mantendo `alt`, `width`, `height` e `loading="lazy"`.
- `logo-catech.png` não foi enviado: "CATECH" no cabeçalho é texto HTML.
- Se algo reprovar no Lighthouse, corrigir e fazer os commits `fix:` e `docs:`.

## Observações
- Um primeiro `gh repo create ... --push` rodado por mim foi bloqueado pelo sistema de permissões; você criou o repositório e eu liguei o Pages depois.
- O servidor local de teste (porta 8080) era só para o navegador embutido; não faz parte do projeto.
- A senha de teste no código existe só para demonstração. Em produção a checagem seria no servidor.
