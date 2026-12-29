---
name: add-i18n
description: Adiciona, renomeia ou remove textos de interface nos arquivos i18n/locales/pt-BR.json e en.json mantendo paridade de chaves, e substitui texto hardcoded em componentes por $t. Use para "traduzir", "adicionar texto", "mudar label", "texto em inglês faltando".
---

# Textos de interface (i18n)

Leia antes: `.claude/rules/i18n.md`.

1. Escolha a chave: inglês, camelCase, agrupada por área (`home.hero.title`).
   Procure se já existe chave equivalente (`grep` nos JSON) antes de criar.
2. Edite **os dois** arquivos na mesma alteração, mesma posição/ordem de chave.
3. Use no código: `$t('chave')` no template, `t('chave')` no script (`useI18n()`), com
   interpolação/plural do vue-i18n quando houver variável.
4. Renomear/remover chave: busque todos os usos (`grep -rn "chave" app/`) e atualize.
5. Rode `pnpm test` — o teste de paridade de chaves precisa passar.
6. Confira o texto em `/` e `/en/` se for visível.
