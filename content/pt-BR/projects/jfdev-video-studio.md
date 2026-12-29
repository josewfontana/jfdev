---
title: JFDev Video Studio
description: App local para videoaulas com narração por IA, personagens 2D com lip sync e renderização automática.
date: 2026-01-01
stack: [FastAPI, SQLite, React, TypeScript, Remotion, FFmpeg, Montreal Forced Aligner]
featured: true
# TODO: re-enable JFDev Video Studio when layout is ready
draft: true
category: product
tag: Produto próprio / App local
symbol: VF.
tone: teal
titleHighlight: Videoaulas com lip sync em pt-BR.
overline: Produto próprio / Pipeline local
caseNumber: Case 04
contextTitle: Produzir a aula no próprio computador.
contextLead: Fila simples, um worker de GPU e o mesmo render na prévia e no arquivo final.
challenge: Produzir videoaulas narradas por IA pede fila de jobs, um único uso da GPU, lip sync em português e um render que coincida com a prévia, sem montar Redis ou Celery para um app local.
approach: O JFDev Video Studio é um app local. O backend é FastAPI com SQLite, a interface de administração é React e TypeScript no Vite, e o Remotion cuida da prévia e do render final. O FFmpeg entra na renderização. A API e o worker rodam em processos separados; só o worker carrega o modelo de voz.
decisions:
  - label: 01 / Fila
    title: SQLite e um worker de GPU
    text: A fila de jobs é uma tabela SQLite com um único worker, para os jobs não disputarem a GPU. Não há Redis nem Celery. A API e o worker são processos separados.
  - label: 02 / Contrato
    title: Tipos gerados do OpenAPI
    text: O FastAPI exporta openapi.json. Os tipos TypeScript são gerados a partir dele, e uma checagem falha o build se o contrato divergir.
  - label: 03 / Lip sync
    title: Alinhador e 18 visemas
    text: O Montreal Forced Aligner substituiu o Rhubarb, que ignora idioma e texto e não é determinístico. Os fonemas alinhados mapeiam para 18 visemas de pt-BR, com coarticulação e duração mínima de fechamento. Ajustes manuais criam uma versão derivada, sem sobrescrever o original.
  - label: 04 / Render
    title: Remotion e FFmpeg
    text: O Remotion é o player de prévia e o render final, para o que se vê na prévia ser o que é exportado. O FFmpeg participa da renderização.
stackTitle: Pipeline local, do áudio ao vídeo.
note: Estudo de caso descritivo. Não apresenta métricas de negócio, clientes ou repositório privado.
imageSlot: /images/projects/jfdev-video-studio/cover.png
---

O app produz videoaulas com narração por IA, personagens 2D com lip sync, legendas e renderização automática. A prévia e o arquivo final passam pelo mesmo caminho de render.
