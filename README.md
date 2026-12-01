# CATECH – protótipo acadêmico

Projeto Final de Desenvolvimento de Interfaces (CEUB, 2/2026). **Não é o site oficial** do CATECH – Centro Acadêmico de Engenharias e Ciências Tecnológicas.
Todo texto marcado `[EXEMPLO]` é provisório e deve ser substituído por conteúdo real.

## Como rodar
Abra `index.html` no navegador (duplo clique) **ou** sirva a pasta:
```
npx http-server -p 8080
```
Conta de teste do login simulado [EXEMPLO]: `aluno@exemplo.com` / `Catech@2026`.

## Estrutura
```
index.html  login.html
css/style.css          tokens (claro/escuro/alto contraste), base, componentes
js/a11y.js             painel de acessibilidade + localStorage (roda no <head>)
js/main.js             menu hambúrguer, formulário de contato
js/carousel.js         carrossel do hero
js/search.js           busca e filtro dos cartões
js/login.js            login simulado
assets/img/            logo-pato.png, placeholder-pato.svg, slide-1..3.svg
```
Pendências de assets: `logo-catech.png` não foi fornecido (o nome "CATECH" é texto HTML); os slides são ilustrações SVG de exemplo – troque por fotos reais (WebP) mantendo `alt`, `width`, `height` e `loading="lazy"`.

## Paleta e contraste (WCAG 2.2, razão calculada)
Mínimo AA: 4,5:1 texto normal; 3:1 texto grande e componentes.

| Tema | Par (texto / fundo) | Razão |
|---|---|---|
| Claro | #1A1A1A / #FFFFFF | 17,40 |
| Claro | #475467 / #FFFFFF | 7,69 |
| Claro | #475467 / #EEF3FA | 6,89 |
| Claro | #0B52B8 / #FFFFFF (link) | 7,21 |
| Claro | #0B52B8 / #EEF3FA (link) | 6,47 |
| Claro | #FFFFFF / #0B52B8 (header, botão) | 7,21 |
| Claro | #1A1A1A / #FFD60A (botão amarelo) | 12,33 |
| Claro | #1A1A1A / #FF8A3D (botão laranja) | 7,42 |
| Claro | #FFD60A / #0B52B8 (destaque no azul) | 5,11 |
| Claro | #B42318 / #FFFFFF (erro) | 6,57 |
| Claro | #067647 / #FFFFFF (sucesso) | 5,69 |
| Escuro | #F2F5FA / #0A1428 | 16,80 |
| Escuro | #B6C2D9 / #0A1428 | 10,24 |
| Escuro | #B6C2D9 / #12203F | 8,98 |
| Escuro | #8DBBFF / #0A1428 (link) | 9,34 |
| Escuro | #0A1428 / #FFD60A (botão) | 13,01 |
| Escuro | #FF9B91 / #0A1428 (erro) | 9,05 |
| Escuro | #6CE9A6 / #0A1428 (sucesso) | 12,11 |
| Alto contraste | #FFFFFF / #000000 | 21,00 |
| Alto contraste | #FFD60A / #000000 | 14,88 |
| **Proibido** | #FFD60A / #FFFFFF | 1,41 |
| **Proibido** | #FF8A3D / #FFFFFF | 2,35 |

Regra: amarelo e laranja nunca são texto sobre branco; só fundo de botão com texto escuro, destaque sobre azul/preto ou decoração.

## 10 heurísticas de Nielsen
1. **Visibilidade do estado do sistema** – a busca anuncia “N cartões encontrados”; o carrossel mostra o slide atual nos indicadores; o painel mostra o tamanho da fonte em %.
2. **Correspondência com o mundo real** – linguagem simples e o pato como personagem; ícones conhecidos (☰ menu, ⏸ pausa).
3. **Controle e liberdade do usuário** – pausa do carrossel, “Limpar busca”, “Restaurar padrão” no painel, Esc fecha menu e painel.
4. **Consistência e padrões** – mesmo cabeçalho/rodapé nas duas páginas, mesmos botões e cores de erro/sucesso em todos os formulários.
5. **Prevenção de erros** – campos com tipo correto (`email`, `password`), dicas (“mínimo 10 caracteres”), `autocomplete`, mostrar senha para conferir o que digitou.
6. **Reconhecimento em vez de memorização** – labels sempre visíveis, categorias da busca listadas, conta de teste mostrada no login.
7. **Flexibilidade e eficiência** – skip-link, setas do teclado no carrossel, busca por texto + categoria, preferências salvas entre visitas.
8. **Estética e design minimalista** – página única com poucas seções, paleta curta, cartões com o mesmo formato.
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
| Busca e “nenhum resultado”; contato e login (erros e sucesso simulado) | Testado por script |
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
