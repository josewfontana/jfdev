---
name: new-content
description: Cria ou edita um post do blog ou um projeto do portfólio em Nuxt Content, nas versões pt-BR e en, com frontmatter válido pelo schema. Use para "novo post", "escrever artigo", "adicionar projeto", "traduzir post".
---

# Novo conteúdo (blog/projeto)

Leia antes: `.claude/rules/content.md` e `content.config.ts` (schema atual).

1. **Tipo e slug**: `blog` ou `projects`. Slug kebab-case sem acentos; posts prefixados com
   `YYYY-MM-` (data de hoje se não informada).
2. **Arquivos — os dois são obrigatórios**, sempre, com o mesmo nome (o site é sempre
   bilíngue; `pnpm test` falha se faltar um):
   - `content/pt-BR/<tipo>/<slug>.md`
   - `content/en/<tipo>/<slug>.md`
3. **Frontmatter**: preencha exatamente os campos do schema da coleção. Novo campo? Altere o
   schema em `content.config.ts` antes, e trate o campo nos dois idiomas.
   ```md
   ---
   title: ...
   description: ...   # 120–160 caracteres, vira meta description
   date: 2026-11-20
   tags: [nuxt, vue]
   draft: true        # até o José aprovar
   ---
   ```
4. **Texto**: o conteúdo é do José. Se ele deu o texto, preserve a voz dele; ao traduzir,
   adapte (não literal). Se ele pediu rascunho, deixe `draft: true` e diga isso.
5. **Imagens**: `public/images/<tipo>/<slug>/` com alt descritivo nos dois idiomas.
6. **Validar**: `pnpm dev`, abra `/blog/<slug>` e `/en/blog/<slug>` (ou projects); rode
   `pnpm typecheck` (schema) e a skill `verify`.
