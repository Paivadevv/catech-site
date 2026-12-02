# CATECH – protótipo acadêmico

Projeto Final de Desenvolvimento de Interfaces (CEUB, 2/2026). **Não é o site oficial** do CATECH – Centro Acadêmico de Engenharias e Ciências Tecnológicas.
Todo texto marcado `[EXEMPLO]` é provisório e deve ser substituído por conteúdo real.

## Como rodar
Abra `index.html` no navegador (duplo clique) **ou** sirva a pasta:
```
npx http-server -p 8080
```
Conta de teste do login simulado [EXEMPLO]: `aluno@exemplo.com` / `Catech@2026`.

## Identidade visual: "Jornal-laboratório" (+ toque de planta técnica)
O site é lido como a edição de um jornal universitário técnico: papel, tinta e **uma só cor de assinatura (azul)**. O amarelo existe só como marca-texto atrás de palavras (sempre com texto escuro). Rótulos, datas e numeração de seção usam fonte mono, herança da "planta técnica".
- **Tipografia:** Fraunces (serifa de contraste) nas manchetes, Inter no texto, JetBrains Mono nos rótulos. Fontes do Google Fonts, com fallback do sistema.
- **Composição:** capa de jornal assimétrica; sumário numerado (01–06) no cabeçalho; cada seção tem estrutura própria (manifesto com letra capitular e notas de margem, reportagens de tamanhos diferentes, agenda tipográfica, "expediente" da diretoria, passos numerados).
- **Mascote:** vira o "carimbo" circular do cabeçalho. Só existe PNG (640 px, fundo branco); uma versão vetorial melhoraria o uso em escala maior.
- **Fotos:** não há fotos reais do CATECH. Os espaços são blocos hachurados marcados "foto a substituir" (nunca imagem fingindo ser registro). Para usar foto real: `<div class="duo" style="--ratio:4/5"><img src="assets/img/fotos/x.webp" alt="..." loading="lazy" width="800" height="1000"></div>` (o efeito duotom azul/tinta unifica fotos de celular).

## Estrutura
```
index.html  login.html  README.md  RESUMO.md
css/style.css          tokens (claro/escuro/alto contraste), base, componentes, seções
js/a11y.js             painel de acessibilidade + localStorage (roda no <head>)
js/main.js             menu em tela cheia (celular), cabeçalho que encolhe, sumário que marca a seção atual, revelação suave, formulário de contato
js/carousel.js         carrossel "Destaques"
js/search.js           busca e filtro (esconde seções sem resultado)
js/login.js            login simulado
assets/img/            logo-pato.png, slide-1..3.svg e card-1..3.svg (ilustrações autorais), placeholder-pato.svg, fotos/ (vazia, para fotos reais)
```

## Contraste (WCAG 2.2, razões calculadas)
Mínimo AA: 4,5:1 texto normal; 3:1 texto grande e componentes.

| Tema | Par | Razão |
|---|---|---|
| Claro | tinta #14110F / papel #F4F1EA | 16,67 |
| Claro | cinza #5A554C / papel | 6,56 |
| Claro | azul #0B52B8 / papel | 6,39 |
| Claro | tinta / marca-texto #FFD60A | 13,32 |
| Claro | papel / azul (botão) | 6,39 |
| Escuro | texto #EDEAE1 / marinho #0E1726 | 14,93 |
| Escuro | link #8DBBFF / marinho | 9,14 |
| Alto contraste | branco / preto | 21,00 |
| Alto contraste | amarelo / preto | 14,88 |

**Auditoria automática no navegador:** percorri todos os textos visíveis da página inicial (146 trechos) comparando a cor real com o fundo real, nos temas claro, escuro, alto contraste claro e alto contraste escuro: **0 reprovações**. (Não cobre texto sobre imagens, pois não há fotos ainda.)

## 10 heurísticas de Nielsen
1. **Visibilidade do estado do sistema** – a busca anuncia “N itens encontrados”; o carrossel mostra o slide atual nos indicadores; o painel mostra o tamanho da fonte em %.
2. **Correspondência com o mundo real** – linguagem simples e o pato como personagem; ícones conhecidos (☰ menu, ⏸ pausa).
3. **Controle e liberdade do usuário** – pausa do carrossel, “Limpar busca”, “Restaurar padrão” no painel, Esc fecha menu e painel.
4. **Consistência e padrões** – mesmo cabeçalho/rodapé nas duas páginas, mesmos botões e cores de erro/sucesso em todos os formulários.
5. **Prevenção de erros** – campos com tipo correto (`email`, `password`), dicas (“mínimo 10 caracteres”), `autocomplete`, mostrar senha para conferir o que digitou.
6. **Reconhecimento em vez de memorização** – labels sempre visíveis, categorias da busca listadas, conta de teste mostrada no login.
7. **Flexibilidade e eficiência** – skip-link, setas do teclado no carrossel, busca por texto + categoria, preferências salvas entre visitas.
8. **Estética e design minimalista** – página única com poucas seções, paleta curta, cartões com o mesmo sistema tipográfico.
9. **Ajudar a reconhecer, diagnosticar e corrigir erros** – mensagem ao lado do campo, dizendo o problema e como corrigir; foco vai ao primeiro erro; resumo em `aria-live`.
10. **Ajuda e documentação** – microcopy de apoio nos formulários, mensagem “nenhum resultado” com sugestão, este README.

## Checklist WCAG 2.2 AA (o que foi verificado)
| Item | Situação |
|---|---|
| Contraste de texto e componentes (tabela acima, 3 temas) | Passa (calculado) |
| HTML semântico, landmarks, hierarquia h1→h2→h3, skip-link | Implementado |
| Foco visível em todos os controles (2.4.7 / 2.4.11) | Implementado (contorno 3px, amarelo em áreas escuras) |
| Alvos ≥ 44px | Implementado (`min-height: 2.75rem`) |
| Labels e erros associados (`aria-describedby`, `aria-invalid`, `aria-live`) | Testado por script |
| Carrossel: pausa, teclado, `prefers-reduced-motion` (2.2.2) | Testado por script |
| Painel: tema, fonte, contraste, animações + localStorage | Testado por script (persiste entre páginas) |
| Busca (esconde seções vazias) e “nenhum resultado”; contato e login (erros e sucesso simulado) | Testado por script |
| Zoom/reflow até 400% | **Não testado manualmente** |
| Leitor de tela real (NVDA) | **Não testado** |
| Lighthouse Acessibilidade ≥ 95 | **Rodar no Chrome** (DevTools → Lighthouse) e anotar a nota |
| Teste só com teclado (Tab/Shift+Tab/Enter/Esc/setas) | **Repetir à mão** antes de entregar |

## Sequência de commits sugerida
1. `chore: estrutura de pastas, README e assets`
2. `feat(css): tokens de cor, temas claro/escuro/alto contraste e base`
3. `feat: index.html semântico com header, hero e rodapé`
4. `feat(js): painel de acessibilidade com localStorage`
5. `feat(js): carrossel acessível`
6. `feat: cartões e busca/filtro`
7. `feat: formulário de contato validado`
8. `feat: login simulado`
9. `docs: contraste, Nielsen e checklist WCAG`
10. `fix: ajustes pós-Lighthouse e teste de teclado`

## Publicação no GitHub Pages
```
git init && git add . && git commit -m "chore: estrutura inicial"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/catech-site.git
git push -u origin main
```
No GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save.** O site fica em `https://SEU-USUARIO.github.io/catech-site/`. Os caminhos são relativos, então funcionam no subdiretório.

## Decisões em linguagem simples (para defender)
- **CSS puro + JS puro:** o site é pequeno; assim eu controlo o contraste e explico cada linha.
- **Variáveis CSS (tokens):** trocar de tema é só trocar os valores; por isso claro, escuro e alto contraste usam o mesmo CSS.
- **Escuro azul-marinho:** combina com a marca em vez de só inverter preto/branco.
- **Amarelo/laranja restritos:** têm contraste de 1,4:1 e 2,3:1 no branco; ficaram só onde passam.
- **a11y.js no `<head>`:** aplica o tema antes de desenhar a página, evitando piscar.
- **Login sem backend:** valida e simula; a senha de teste no código existe só para demonstração, em produção a checagem seria no servidor.
