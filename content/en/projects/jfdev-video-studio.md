---
title: JFDev Video Studio
description: Local app for AI-narrated video lessons, with 2D lip-synced characters and automated rendering.
date: 2026-01-01
stack: [FastAPI, SQLite, React, TypeScript, Remotion, FFmpeg, Montreal Forced Aligner]
featured: true
# TODO: re-enable JFDev Video Studio when layout is ready
draft: true
category: product
tag: Own product / Local app
symbol: VF.
tone: teal
titleHighlight: Video lessons with pt-BR lip sync.
overline: Own product / Local pipeline
caseNumber: Case 04
contextTitle: Produce the lesson on the same computer.
contextLead: A simple queue, a single GPU worker, and the same render in preview and in the exported file.
challenge: AI-narrated video lessons need a job queue, a single GPU worker, Portuguese lip sync and a render that matches the preview, without Redis or Celery for a local app.
approach: JFDev Video Studio is a local app. The backend is FastAPI with SQLite, the admin UI is React and TypeScript on Vite, and Remotion handles both the preview and the final render. FFmpeg is part of rendering. The API and the worker run as separate processes; only the worker loads the voice model.
decisions:
  - label: 01 / Queue
    title: SQLite and one GPU worker
    text: The job queue is a SQLite table with a single worker, so jobs never fight over the GPU. There is no Redis or Celery. The API and the worker are separate processes.
  - label: 02 / Contract
    title: Types generated from OpenAPI
    text: FastAPI exports openapi.json. TypeScript types are generated from it, and a check fails the build if the contract drifts.
  - label: 03 / Lip sync
    title: Aligner and 18 visemes
    text: Montreal Forced Aligner replaced Rhubarb, which ignores language and text and is not deterministic. Aligned phonemes map to 18 pt-BR visemes, with coarticulation and a minimum closure duration. Manual tweaks create a derived version instead of overwriting the original.
  - label: 04 / Render
    title: Remotion and FFmpeg
    text: Remotion is both the preview player and the final render, so what is previewed is what gets exported. FFmpeg is part of rendering.
stackTitle: A local pipeline, from audio to video.
note: Descriptive case study. It does not present business metrics, clients or a private repository.
imageSlot: /images/projects/jfdev-video-studio/cover.png
---

The app produces video lessons with AI narration, 2D lip-synced characters, subtitles and automated rendering. Preview and the exported file go through the same render path.
