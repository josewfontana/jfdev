---
title: Axé em Ordem
description: SaaS multi-tenant para gestão de terreiros, com Vue 3, Laravel, PostgreSQL e assistente de IA.
date: 2026-04-01
stack: [Vue 3, TypeScript, Laravel, PostgreSQL, Vitest, VitePress, Groq, Gemini, Asaas]
featured: true
category: product
tag: Produto próprio / SaaS
symbol: AXÉ.
tone: teal
titleHighlight: Gestão multi-tenant para terreiros.
overline: Produto próprio / Software as a service
caseNumber: Case 01
contextTitle: Um sistema para a rotina da casa.
contextLead: Produto próprio, construído de ponta a ponta, com isolamento de tenant no servidor e IA sob confirmação humana.
challenge: Um terreiro precisa organizar a gestão da comunidade em um único sistema, com várias casas no mesmo produto, sem misturar dados entre tenants e sem deixar a IA agir sozinha sobre informações pessoais.
approach: Foi construído um SaaS multi-tenant com Vue 3 e TypeScript no frontend e Laravel com PostgreSQL no backend. O produto inclui design system com tokens, catálogo de componentes, isolamento de tenant no servidor, assistente de IA com ações confirmadas por uma pessoa e pagamentos PIX via Asaas.
decisions:
  - label: 01 / Tenant
    title: Isolamento no servidor
    text: Um middleware resolve o tenant ativo a partir das memberships do usuário. Os models de tenant usam escopo global em tenant_id e não devolvem registros se nenhum tenant estiver definido. Gravar um registro de outro tenant dispara erro. No frontend, permissões só escondem menus e botões.
  - label: 02 / Design system
    title: Tokens em um arquivo TypeScript
    text: Primitivos, tokens semânticos de claro e escuro e tokens de componente ficam em um único arquivo. Um script gera o CSS e o TypeScript tipado. O Vitest falha se a saída estiver desatualizada ou se um par de cores ficar abaixo do contraste WCAG (4.5:1 para texto, 3:1 para componentes e texto grande). O catálogo em VitePress publica llms.txt e um inventário JSON para ferramentas de IA.
  - label: 03 / IA
    title: Ação confirmada e dado mascarado
    text: O assistente propõe ações, como lançar uma despesa ou atualizar estoque. Uma pessoa confirma, as permissões são checadas de novo e confirmar duas vezes devolve o mesmo resultado sem gravar duas vezes. Identificadores pessoais são mascarados antes de qualquer envio a provedores de IA. A cadeia de modelos é Groq e, em seguida, Gemini.
  - label: 04 / Pagamentos
    title: PIX via Asaas
    text: As cobranças em PIX passam pelo Asaas, dentro do mesmo produto multi-tenant.
stackTitle: Engenharia do produto.
note: Estudo de caso descritivo. Não apresenta métricas de negócio, clientes ou repositório privado.
imageSlot: /images/projects/axe-em-ordem/cover.png
cover: /images/projects/axe-em-ordem/cover.png
coverAlt: "Tela inicial do Axé em Ordem com agenda, próximas giras e avisos da casa"
---

O frontend usa Vue 3 e TypeScript. O backend usa Laravel e PostgreSQL. O design system gera CSS e TypeScript a partir dos tokens, e o catálogo de componentes documenta o que já existe para pessoas e para ferramentas de IA.
