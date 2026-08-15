# 💻 Meu Blog Tech

Site de blog pessoal sobre tecnologia, com visual "de marca": glassmorphism, tipografia
autoral (Space Grotesk + Inter + JetBrains Mono), tema claro/escuro com transição suave,
sombras em camadas para dar profundidade e microanimações discretas. HTML + CSS + JS puros
(sem build step), pronto pra abrir no VS Code e subir pro GitHub Pages.

```
meu-blog-tech/
├── index.html              → página inicial (hero + grid de posts)
├── posts/
│   ├── post-1.html          → "Meu primeiro post"
│   ├── post-2.html          → "A quantidade de dados no mundo é surreal"
│   ├── post-3.html          → "O primeiro mouse não era de plástico"
│   └── post-4.html          → "O primeiro computador não foi a máquina de Turing?"
├── assets/
│   ├── css/style.css        → design tokens + todos os componentes
│   └── js/script.js         → tema, reações, scroll reveal, navbar
└── README.md
```

## Como rodar localmente

Não precisa de servidor nem instalação — é HTML/CSS/JS puro:

1. Abra a pasta `meu-blog-tech` no VS Code.
2. Instale a extensão **Live Server** (opcional, mas recomendado para live-reload).
3. Clique com o botão direito em `index.html` → **Open with Live Server**.
   (ou simplesmente dê duplo clique em `index.html` para abrir direto no navegador)

## Como subir pro GitHub

```bash
cd meu-blog-tech
git init
git add .
git commit -m "feat: primeira versão do blog com tema claro/escuro e glassmorphism"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/meu-blog-tech.git
git push -u origin main
```

Para publicar de graça com **GitHub Pages**: no repositório, vá em
`Settings → Pages → Branch: main / (root)` e salve. Em alguns minutos o site
fica no ar em `https://SEU-USUARIO.github.io/meu-blog-tech/`.

---

## ✅ Checklist do roteiro (os 4 tópicos)

Documentando exatamente como cada etapa pedida foi implementada, e o que cada uma contém:

### Tópico 1 — Lista de melhorias
Além do clone da estrutura original (hero + grid de cards + página de post), o projeto
ganhou uma camada de "identidade de marca":
- Paleta com gradiente violeta → ciano (`--accent-1` / `--accent-2`) usada em títulos,
  botões e ícones.
- Cards em vidro (glassmorphism) com `backdrop-filter: blur()`.
- Tipografia própria: **Space Grotesk** (títulos), **Inter** (texto) e **JetBrains Mono**
  (metadados, tipo "3 min de leitura" — reforça o clima "tech").
- Fundo com "aurora" animada (blobs com `blur` + `keyframes`) atrás do herói.
- Cards que sobem com fade ao entrar na tela (`IntersectionObserver` em `script.js`).
- Reações (❤️ / 👍) clicáveis e persistentes por post, usando `localStorage`.
- Post individual com autor, avatar com iniciais, tempo de leitura, fonte citada e
  posts relacionados no rodapé — igual ao card de exemplo (imagem 2).

### Tópico 2 — Botão de troca de tema no modo escuro
Fica no canto direito da navbar (`.theme-toggle`), estilizado como um switch:
- O estado atual é salvo em `localStorage` (`meu-blog-tech:theme`), então a escolha do
  usuário persiste entre visitas e entre páginas do site.
- Se o usuário nunca escolheu manualmente, o site respeita a preferência do sistema
  operacional (`prefers-color-scheme`) e continua acompanhando se ela mudar.
- Ao clicar, o atributo `data-theme="dark"` é alternado no `<html>`, e todas as variáveis
  de cor em `:root` / `[data-theme="dark"]` mudam de uma vez (ver `style.css`, seção 1).
- A bolinha do switch desliza com `transform: translateX()` e os ícones de sol/lua
  fazem um crossfade de opacidade.

### Tópico 3 — Efeito de transição no CSS (suavizar a troca de cores)
Em vez de a página "piscar" ao trocar de tema, os elementos-chave (`body`, `.navbar`,
`.card`, `.glass`, `.theme-toggle`, `footer`, etc.) têm:
```css
transition: background-color .5s cubic-bezier(.4,0,.2,1),
            color .35s ease,
            border-color .45s ease,
            box-shadow .45s ease;
```
Isso faz o fundo, o texto e as bordas mudarem de cor suavemente em vez de trocarem
instantaneamente — é a variável `--speed-theme` centralizando essa velocidade.
`prefers-reduced-motion` também é respeitado: quem prefere menos animação recebe
transições quase instantâneas.

### Tópico 4 — `box-shadow` para sensação de profundidade
Sistema de sombras em 3 camadas, definido como tokens (`--shadow-sm/md/lg`) e usado de
forma consistente:
- Cards usam `--shadow-md` em repouso e sobem (`translateY(-8px)`) com `--shadow-lg`
  + um brilho colorido (`--shadow-glow`) no hover — reforça o efeito "vidro flutuando".
- Botões primários e o card de capa do post usam sombras mais fortes para parecerem
  "na frente" do fundo.
- No tema escuro as sombras ficam mais escuras e o glow do hover fica mais evidente,
  já que o contraste em telas escuras funciona diferente do claro.

---

Feito com ☕ e CSS.
