---
name: deploy-vps
description: Prepara, documenta ou atualiza o deploy do site Nuxt na VPS própria (build node-server, systemd/PM2, reverse proxy com TLS, release atômico e rollback). Use para "deploy", "publicar", "configurar servidor", "nginx", "systemd".
---

# Deploy na VPS

Leia antes: `.claude/rules/deploy-vps.md`.

**Nunca** execute nada na VPS (ssh, rsync, scp, restart) sem o José pedir explicitamente
naquela conversa. Por padrão, esta skill gera/atualiza arquivos em `deploy/` e explica os
passos.

1. **Build local de prova**: `pnpm build` e `pnpm preview` — confirme que sobe e que as
   rotas prerenderizadas existem em `.output/public/`.
2. **Artefatos em `deploy/`** (sem segredos):
   - `jfdev.service` — unit systemd: `ExecStart=/usr/bin/node .output/server/index.mjs`,
     `WorkingDirectory=<app>/current`, `EnvironmentFile=<app>/.env`, `Restart=always`,
     usuário sem privilégios, `HOST=127.0.0.1`, `PORT=3000`.
   - config do reverse proxy (nginx ou Caddy, conforme o José usa): domínio, TLS, proxy
     para `127.0.0.1:3000`, `Cache-Control: public, max-age=31536000, immutable` em `/_nuxt/`,
     compressão.
   - `release.sh` — build → `releases/<timestamp>` → symlink `current` → restart →
     healthcheck (`curl -fsS`) → manter últimas 5 releases.
3. **Variáveis**: mantenha `.env.example` atualizado (`NUXT_PUBLIC_SITE_URL`, etc.).
4. **Checklist pós-deploy**: HTTPS ok, `/` e `/en/` respondem 200, 404 traduzido,
   `sitemap.xml`/`robots.txt` acessíveis, headers de cache corretos.
5. Pergunte ao José qual proxy (nginx/Caddy), gerenciador (systemd/PM2) e caminho da app
   na VPS se ainda não estiverem em `deploy/`.
