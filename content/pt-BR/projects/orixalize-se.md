---
title: Orixalize-se
description: Loja, cursos e agendamento de Jogo de Búzios, com Nuxt 4 estático e WordPress headless.
date: 2026-03-01
stack: [Nuxt 4, WordPress, WooCommerce, Store API, Google Calendar]
featured: true
category: product
tag: Produto / Nuxt estático
symbol: ORI.
tone: terracotta
titleHighlight: Loja, cursos e agenda.
overline: Produto / Site estático com conteúdo ao vivo
caseNumber: Case 02
contextTitle: Publicar Nuxt onde não há Node.
contextLead: A hospedagem não oferece Node.js nem SSH, então o frontend é gerado e o conteúdo vivo vem do WordPress.
challenge: O projeto reúne loja, cursos e agendamento de leituras de Jogo de Búzios. O plano de hospedagem não tem Node.js nem SSH, então o Nuxt não pode rodar como servidor. Mesmo assim, produtos, agenda e textos precisam continuar vindo do WordPress.
approach: O frontend é Nuxt 4 gerado com nuxt generate e ssr false, publicado como arquivos estáticos por FTPS. O navegador busca produtos, horários e textos no WordPress headless e no WooCommerce. A agenda vem do Google Calendar e do WordPress.
decisions:
  - label: 01 / Hospedagem
    title: Nuxt gerado, sem servidor Node
    text: Como o host não executa Node, o site é construído com nuxt generate e ssr false. O deploy envia os arquivos estáticos por FTPS. Produtos, agenda e textos continuam sendo buscados no WordPress pelo navegador.
  - label: 02 / Carrinho
    title: Cart-Token da Store API
    text: A Store API do WooCommerce acompanha o carrinho pelo header Cart-Token. O cliente Nuxt guarda esse token em cookie e o reenvia a cada pedido. No WordPress, o Cart-Token foi exposto no CORS por um filtro, para não sobrescrever o header que o próprio WooCommerce já envia.
  - label: 03 / Conteúdo
    title: Agenda e página Sobre
    text: Os horários vêm do Google Calendar e do WordPress. Na página Sobre, editada no editor de blocos, o Nuxt carrega os estilos globais e o CSS dos blocos para o layout renderizar sem reconstruir os blocos à mão.
stackTitle: Estático na frente, WordPress atrás.
note: Estudo de caso descritivo. Não apresenta métricas de negócio, clientes ou repositório privado.
imageSlot: /images/projects/orixalize-se/cover.png
cover: /images/projects/orixalize-se/cover.png
coverAlt: "Página inicial da Orixalize-se com acesso à loja e ao agendamento de jogo de búzios"
---

O Nuxt 4 entrega o frontend estático. WordPress e WooCommerce seguem como origem de produtos, carrinho, agenda e textos editáveis.
