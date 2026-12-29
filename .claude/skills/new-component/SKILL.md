---
name: new-component
description: Cria um componente Vue reutilizável (app/components) com props/emits tipados, Tailwind v4 com tokens, i18n e acessibilidade, mais teste quando houver comportamento. Use para "criar componente", "extrair componente", "novo botão/card/etc".
---

# Novo componente

Leia antes: `.claude/rules/vue-components.md`, `styling-tailwind.md`, `typescript.md`.

1. **Antes de criar**, procure em `app/components/` algo que já resolva ou possa ser
   estendido com uma prop. Não duplique.
2. **Local e nome**: escolha a pasta (`ui/`, `layout/`, `content/`, ou domínio como `blog/`).
   `PascalCase.vue`, sem repetir o prefixo da pasta. Uso: `<PastaNome>`.
3. **API**: defina props/emits/slots tipados primeiro. Mínimo de props; variantes como
   union literal (`variant?: 'primary' | 'ghost'`) mapeadas para classes completas:
   ```ts
   const variants = {
     primary: 'bg-primary text-primary-foreground hover:bg-primary-hover',
     ghost: 'bg-transparent text-foreground hover:bg-surface-elevated',
   } as const
   ```
4. **Template**: HTML semântico, elemento nativo certo, foco visível, textos via `$t`,
   `aria-*` traduzidos quando necessários. Cores: tokens semânticos; `brand-*` só onde a cor é a identidade JFDEV (ver `styling-tailwind.md`).
5. **Teste**: se o componente tem comportamento (estado, emits, lógica condicional), crie
   `tests/nuxt/components/<Pasta><Nome>.test.ts` com `mountSuspended`.
6. **Validar**: skill `verify`; confira visualmente em claro/escuro e 375px.
