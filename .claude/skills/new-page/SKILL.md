---
name: new-page
description: Cria uma nova rota/página no site Nuxt (app/pages) seguindo as regras do projeto — SEO traduzido, i18n pt-BR/en, layout, link na navegação e prerender. Use quando o pedido for "criar página", "nova rota", "adicionar seção /x".
---

# Nova página

Leia antes: `.claude/rules/pages-routing.md`, `i18n.md`, `seo-a11y-perf.md`.

1. **Rota**: defina o slug em inglês, kebab-case (`/about`, `/uses`). Crie
   `app/pages/<slug>.vue` (ou `<slug>/index.vue` se terá subrotas).
2. **Textos**: adicione em `i18n/locales/pt-BR.json` **e** `en.json` (mesmas chaves):
   - `seo.<page>.title`, `seo.<page>.description`
   - `<page>.*` para o conteúdo da página
   - `nav.<page>` se entrar na navegação
3. **Página** (esqueleto):
   ```vue
   <script setup lang="ts">
   const { t } = useI18n()

   useSeoMeta({
     title: () => t('seo.<page>.title'),
     description: () => t('seo.<page>.description'),
     ogTitle: () => t('seo.<page>.title'),
     ogDescription: () => t('seo.<page>.description'),
   })
   </script>

   <template>
     <section class="...">
       <h1>{{ $t('<page>.title') }}</h1>
     </section>
   </template>
   ```
   Se buscar dados: `useAsyncData` com key incluindo locale + `watch: [locale]`, e 404 com
   `createError` quando não houver dado.
4. **Navegação**: se for item de menu, adicione em `app/components/layout/` (lista de links
   da nav) usando `<NuxtLinkLocale>`.
5. **Renderização**: garanta que a rota é prerenderizada (`routeRules`) a menos que seja
   dinâmica por natureza.
6. **Validar**: rode a skill `verify`. Abra `/<slug>` e `/en/<slug>`.
