---
title: Entretom
description: Multi-tenant WhatsApp gateway with Laravel, a React panel and an AI assistant that calls tools.
date: 2026-02-01
stack: [Laravel, React, Evolution API, WhatsApp, Tool calling]
featured: true
category: product
tag: Own product / WhatsApp
symbol: TOM.
tone: charcoal
titleHighlight: WhatsApp with AI, and a person in control.
overline: Own product / Multi-tenant gateway
caseNumber: Case 03
contextTitle: One number, one assistant, the client's backend.
contextLead: Each connected number can run an assistant that calls tools defined by the client.
challenge: A multi-tenant WhatsApp gateway needs each number to answer with AI without repeating actions, without talking over a person, and without leaving the contact unanswered when the model fails.
approach: Entretom was built with Laravel, a React panel and Evolution API. Each connected number can run an AI assistant that calls client-defined tools through signed requests to the client's own backend.
decisions:
  - label: 01 / Tool calling
    title: At most 4 rounds
    text: Each message can use up to 4 tool rounds. On the last one, the model is forced to reply in plain text.
  - label: 02 / Fallback
    title: Model chain and unique calls
    text: Models sit in a fallback chain. Because a later model can try to repeat an action the first model already ran, every tool call is keyed by name and arguments and never fires twice.
  - label: 03 / Human
    title: Check again before acting
    text: Before running a tool or sending a reply, the worker checks again whether someone turned the AI off or a person took over the chat. If every model fails, the contact still gets a fallback message.
  - label: 04 / Handoff
    title: A summary for the person
    text: When the chat is handed to a person, a background job writes a short summary, the intent and a suggested reply.
stackTitle: Queue, tools and handoff.
note: Descriptive case study. It does not present business metrics, clients or a private repository.
imageSlot: /images/projects/entretom/cover.png
---

Laravel runs the gateway. The React panel follows the connected numbers. Evolution API connects WhatsApp, and the assistant calls the client's backend only through signed requests.
