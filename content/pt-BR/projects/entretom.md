---
title: Entretom
description: Gateway multi-tenant de WhatsApp, com Laravel, painel em React e assistente de IA com tool calling.
date: 2026-02-01
stack: [Laravel, React, Evolution API, WhatsApp, Tool calling]
featured: true
category: product
tag: Produto próprio / WhatsApp
symbol: TOM.
tone: charcoal
titleHighlight: WhatsApp com IA e humano no controle.
overline: Produto próprio / Gateway multi-tenant
caseNumber: Case 03
contextTitle: Um número, um assistente, um backend do cliente.
contextLead: Cada número conectado pode usar um assistente que chama ferramentas definidas pelo cliente.
challenge: Um gateway de WhatsApp multi-tenant precisa deixar cada número atender com IA sem repetir ações, sem falar por cima de um humano e sem deixar o contato sem resposta quando o modelo falha.
approach: O Entretom foi construído com Laravel, um painel em React e a Evolution API. Cada número conectado pode executar um assistente de IA que chama ferramentas definidas pelo cliente, por pedidos assinados ao backend dele.
decisions:
  - label: 01 / Tool calling
    title: No máximo 4 rodadas
    text: Cada mensagem pode ter até 4 rodadas de ferramenta. Na última, o modelo é obrigado a responder em texto simples.
  - label: 02 / Fallback
    title: Cadeia de modelos e chamadas únicas
    text: Os modelos ficam em uma cadeia de fallback. Como um modelo seguinte pode tentar repetir uma ação que o primeiro já executou, cada chamada de ferramenta é identificada por nome e argumentos e não dispara duas vezes.
  - label: 03 / Humano
    title: Checagem antes de agir
    text: Antes de executar uma ferramenta ou enviar uma resposta, o worker verifica de novo se alguém desligou a IA ou se uma pessoa assumiu a conversa. Se todos os modelos falharem, o contato ainda recebe uma mensagem de fallback.
  - label: 04 / Handoff
    title: Resumo para a pessoa
    text: Quando a conversa passa para um humano, um job em segundo plano escreve um resumo curto, a intenção e uma sugestão de resposta.
stackTitle: Fila, ferramentas e passagem para humano.
note: Estudo de caso descritivo. Não apresenta métricas de negócio, clientes ou repositório privado.
cover: /images/projects/entretom/cover.png
imageSlot: /images/projects/entretom/cover.png
---

O Laravel opera o gateway. O painel em React acompanha os números. A Evolution API conecta o WhatsApp, e o assistente só chama o backend do cliente por pedidos assinados.
