---
name: verify
description: Valida o trabalho antes de declarar pronto — roda lint, typecheck, testes e build, e checa visualmente as páginas afetadas em pt-BR/en, mobile/desktop, claro/escuro. Use ao terminar qualquer mudança de código ou quando pedirem "verifica", "testa", "está tudo ok?".
---

# Verificar

1. `pnpm lint:fix` e depois `pnpm check` (lint + typecheck + test).
   Falhou? Corrija a causa. Não desative regra de lint, não use `@ts-expect-error` e não pule
   teste para passar — se for impossível corrigir, reporte com a saída do erro.
2. Se mexeu em `nuxt.config.ts`, `content.config.ts`, `server/`, rotas ou dependências:
   `pnpm build` precisa passar (inclui prerender — erros de link/404 aparecem aqui).
3. Mudança visual: com `pnpm dev`, abra as rotas afetadas em `/` e `/en/`, em 375px e
   desktop, tema claro e escuro. Se não houver como abrir navegador, diga explicitamente
   que a checagem visual **não** foi feita.
4. Checklist rápido do diff:
   - texto hardcoded? chave faltando em um dos idiomas?
   - página nova sem `useSeoMeta`?
   - `any`, `unknown`, `as T`, `!`, `@ts-*`, `console.log`, código comentado?
   - tipo redeclarado que deveria ser derivado (`z.infer`, `as const`, tipos gerados)?
   - dado externo usado sem passar por schema zod?
   - cor crua do Tailwind em vez de token?
   - `<img>`/`<a href>` interno em vez de `<NuxtImg>`/`<NuxtLinkLocale>`?
5. Para mudanças grandes, ofereça rodar o subagente `nuxt-reviewer` no diff.
6. Resuma: o que mudou, o que foi verificado e como, e o que ficou de fora.
