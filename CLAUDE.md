# CLAUDE.md

@AGENTS.md

## Específico do Claude Code

- Responda ao José em **português (pt-BR)**; código, commits e nomes em inglês.
- As regras em `.claude/rules/*.md` carregam sozinhas pelo `paths:` do frontmatter quando você
  toca arquivos da área. Elas complementam o AGENTS.md; em conflito, a regra mais específica vence.
- Antes de usar uma API do Nuxt/Content/i18n que você não tem certeza que existe na versão
  instalada, confira em `node_modules/<pacote>` ou na doc oficial — o ecossistema muda rápido
  (Nuxt 4, Content 3, i18n v10, Tailwind v4). Não invente opções de config.

### Skills do projeto (`.claude/skills/`)

| Skill            | Use quando                                                     |
| ---------------- | -------------------------------------------------------------- |
| `new-page`       | criar uma rota nova (página + SEO + i18n + link na nav)         |
| `new-component`  | criar componente Vue reutilizável                               |
| `new-content`    | criar post do blog ou projeto (pt-BR + en)                      |
| `add-i18n`       | adicionar/ajustar textos de UI nos dois idiomas                 |
| `verify`         | validar o trabalho (check + build + checagem visual)            |
| `deploy-vps`     | preparar/atualizar o deploy na VPS                              |

### Subagentes (`.claude/agents/`)

| Agente            | Para                                                           |
| ----------------- | -------------------------------------------------------------- |
| `nuxt-reviewer`   | revisar um diff contra AGENTS.md + rules (só leitura)          |
| `a11y-seo-auditor`| auditar acessibilidade, SEO e performance de páginas           |
| `i18n-auditor`    | achar texto hardcoded e chaves faltando entre pt-BR/en         |

Use subagentes só quando o José pedir ou quando a skill `verify` indicar.

### Fluxo padrão

1. Ler a regra da área → 2. implementar → 3. `pnpm lint:fix` → 4. skill `verify` → 5. resumir
   o que mudou e o que **não** foi verificado.
