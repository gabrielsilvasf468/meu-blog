# Meu Blog

Blog pessoal feito com [Astro](https://astro.build), hospedado no GitHub Pages.

## Estrutura

```
src/
├── content/
│   ├── artigos/     ← posts de artigos (.md ou .mdx)
│   ├── lifestyle/   ← posts de lifestyle (.md ou .mdx)
│   └── config.ts    ← schema dos posts
├── layouts/
│   ├── Base.astro   ← layout geral (header, footer)
│   └── Post.astro   ← layout de post individual (com Giscus)
└── pages/
    ├── index.astro
    ├── sobre.astro
    ├── artigos/
    └── lifestyle/
```

## Desenvolvimento local

```bash
npm install
npm run dev
```

Acesse em `http://localhost:4321`

## Criar um novo post

Crie um arquivo `.md` em `src/content/artigos/` ou `src/content/lifestyle/`:

```markdown
---
title: "Título do Post"
description: "Descrição curta opcional."
pubDate: 2024-06-15
---

Conteúdo do post em Markdown...
```

## Configurar Giscus (comentários)

1. Acesse [giscus.app](https://giscus.app)
2. Preencha o repositório do seu blog
3. Ative o GitHub Discussions no repositório (Settings → Features → Discussions)
4. Copie os valores gerados pelo Giscus
5. Adicione ao frontmatter do post:

```markdown
---
title: "Meu Post"
pubDate: 2024-06-15
giscusRepo: "seu-usuario/meu-blog"
giscusRepoId: "R_xxxxxxxxxxxx"
giscusCategory: "Announcements"
giscusCategoryId: "DIC_xxxxxxxxxxxx"
---
```

## Deploy no GitHub Pages

1. Crie um repositório no GitHub chamado `meu-blog`
2. Em `astro.config.mjs`, substitua `seu-usuario` pelo seu usuário do GitHub
3. Faça o push do projeto:

```bash
git init
git add .
git commit -m "primeiro commit"
git branch -M main
git remote add origin https://github.com/seu-usuario/meu-blog.git
git push -u origin main
```

4. No GitHub, vá em **Settings → Pages → Source** e selecione **GitHub Actions**
5. O deploy acontece automaticamente a cada push na branch `main`

O blog ficará disponível em `https://seu-usuario.github.io/meu-blog`
