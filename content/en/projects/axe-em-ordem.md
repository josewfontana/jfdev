---
title: Axé em Ordem
description: Multi-tenant SaaS for terreiro management, built with Vue 3, Laravel, PostgreSQL and an AI assistant.
date: 2026-04-01
stack: [Vue 3, TypeScript, Laravel, PostgreSQL, Vitest, VitePress, Groq, Gemini, Asaas]
featured: true
category: product
tag: Own product / SaaS
symbol: AXÉ.
tone: teal
titleHighlight: Multi-tenant management for terreiros.
overline: Own product / Software as a service
caseNumber: Case 01
contextTitle: One system for the house's daily work.
contextLead: An in-house product, built end to end, with tenant isolation on the server and AI actions that a person must confirm.
challenge: A terreiro needs to run community management in one system, with several houses on the same product, without mixing data across tenants and without letting AI act alone on personal information.
approach: A multi-tenant SaaS was built with Vue 3 and TypeScript on the frontend and Laravel with PostgreSQL on the backend. The product includes a token-based design system, a component catalog, server-side tenant isolation, an AI assistant whose actions a person confirms, and PIX payments through Asaas.
decisions:
  - label: 01 / Tenant
    title: Isolation on the server
    text: Middleware resolves the active tenant from the user's memberships. Tenant models use a global scope on tenant_id and return no records if no tenant is set. Writing a record for another tenant throws an error. On the frontend, permissions only hide menus and buttons.
  - label: 02 / Design system
    title: Tokens in one TypeScript file
    text: Primitives, semantic light and dark tokens, and component tokens live in a single file. A script generates the CSS and typed TypeScript. Vitest fails if the output is stale or if a color pair drops below WCAG contrast (4.5:1 for text, 3:1 for components and large text). The VitePress catalog publishes llms.txt and an inventory JSON for AI coding tools.
  - label: 03 / AI
    title: Confirmed actions and masked data
    text: The assistant proposes actions such as logging an expense or updating stock. A person confirms, permissions are checked again, and confirming twice returns the same result without writing twice. Personal identifiers are masked before anything is sent to AI providers. The model chain is Groq, then Gemini.
  - label: 04 / Payments
    title: PIX through Asaas
    text: PIX charges go through Asaas, inside the same multi-tenant product.
stackTitle: How the product is engineered.
note: Descriptive case study. It does not present business metrics, clients or a private repository.
imageSlot: /images/projects/axe-em-ordem/cover.png
cover: /images/projects/axe-em-ordem/cover.png
coverAlt: "Axé em Ordem home screen with calendar, upcoming ceremonies and house announcements"
---

The frontend uses Vue 3 and TypeScript. The backend uses Laravel and PostgreSQL. The design system generates CSS and TypeScript from the tokens, and the component catalog documents what already exists for people and for AI tools.
