---
title: Orixalize-se
description: Store, courses and Jogo de Búzios booking, with static Nuxt 4 and headless WordPress.
date: 2026-03-01
stack: [Nuxt 4, WordPress, WooCommerce, Store API, Google Calendar]
featured: true
category: product
tag: Product / Static Nuxt
symbol: ORI.
tone: terracotta
titleHighlight: Store, courses and booking.
overline: Product / Static site with live content
caseNumber: Case 02
contextTitle: Shipping Nuxt where Node is unavailable.
contextLead: The host has no Node.js or SSH, so the frontend is generated and live content comes from WordPress.
challenge: The project combines a store, courses and booking for Jogo de Búzios readings. The hosting plan has no Node.js or SSH, so Nuxt cannot run as a server. Products, schedules and copy still need to come from WordPress.
approach: The frontend is Nuxt 4 built with nuxt generate and ssr false, deployed as static files over FTPS. The browser fetches products, schedules and copy from headless WordPress and WooCommerce. Schedules come from Google Calendar and WordPress.
decisions:
  - label: 01 / Hosting
    title: Generated Nuxt, no Node server
    text: Because the host cannot run Node, the site is built with nuxt generate and ssr false. Deploy uploads the static files over FTPS. The browser still fetches products, schedules and copy from WordPress.
  - label: 02 / Cart
    title: Store API Cart-Token
    text: WooCommerce Store API tracks the cart with a Cart-Token header. The Nuxt client stores that token in a cookie and sends it back on each request. On WordPress, Cart-Token was exposed in CORS through a filter, so it would not overwrite the header WooCommerce already sends.
  - label: 03 / Content
    title: Schedules and the About page
    text: Schedules come from Google Calendar and WordPress. On the About page, edited in the block editor, Nuxt loads the editor's global styles and block CSS so the layout renders without rebuilding the blocks by hand.
stackTitle: Static in front, WordPress behind.
note: Descriptive case study. It does not present business metrics, clients or a private repository.
imageSlot: /images/projects/orixalize-se/cover.png
cover: /images/projects/orixalize-se/cover.png
coverAlt: "Orixalize-se homepage with access to the store and cowrie shell reading bookings"
---

Nuxt 4 delivers the static frontend. WordPress and WooCommerce remain the source of products, cart, schedules and editable copy.
