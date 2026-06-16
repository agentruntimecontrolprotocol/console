# ARCP Console

A web UI for controlling and observing an [ARCP](https://github.com/agentruntimecontrolprotocol)
(Agent Runtime Control Protocol) server — submit agent jobs, watch runs, and
manage agents.

## Stack

- [Nuxt 4](https://nuxt.com) + [Nuxt UI](https://ui.nuxt.com) v4
- [`@nuxt/icon`](https://github.com/nuxt/icon) with Google
  [Material Symbols](https://icones.js.org/collection/material-symbols)
  (`i-material-symbols-*`)
- [`@agentruntimecontrolprotocol/sdk`](https://www.npmjs.com/package/@agentruntimecontrolprotocol/sdk)
  — the ARCP TypeScript SDK (client + transports)

## Theme — Motif

The console is themed with the **Motif** palette, reconstructed from the UniFi
Network design system. The Tailwind color scales live in
[`app/assets/css/main.css`](app/assets/css/main.css) and are mapped onto Nuxt UI's
color aliases in [`app/theme/motif.ui.ts`](app/theme/motif.ui.ts):

| Alias                      | Scale         | Hue            |
| -------------------------- | ------------- | -------------- |
| `primary`                  | `motif-blue`  | 214 (UniFi blue) |
| `neutral`                  | `motif-gray`  | 214 / 8% (cool gray) |
| `success`                  | `motif-green` | 138            |
| `info` / `secondary`       | `motif-aqua`  | 198            |
| `warning`                  | `motif-amber` | 37             |
| `error`                    | `motif-red`   | 358            |

Body type is **Inter**; corner radius is 4px (UniFi default).

## Develop

```bash
cp .env.example .env          # point ARCP_SERVER_URL at your server
docker compose up --build     # http://localhost:3000

# or locally (Node 22+, pnpm):
pnpm install
pnpm dev
```

## Component gallery

A themed, browsable gallery of every Nuxt UI component lives at **`/components`**
(in the app sidebar). Each component has a showcase demonstrating its colors,
variants, sizes, and states in the Motif theme, with ARCP-flavored examples.

- Registry: [`app/utils/gallery.ts`](app/utils/gallery.ts)
- Showcases: [`app/components/showcase/`](app/components/showcase/) — one SFC per component
- Pages: [`app/pages/components/`](app/pages/components/) (index + `[slug]`)

> **Why a gallery and not Storybook?** Storybook is installed (`pnpm storybook`)
> and runs, but its preview build does not apply Nuxt UI v4's Tailwind-v4 theme
> (components render unstyled there — a known upstream integration gap). The
> in-app gallery renders every component **fully themed**, so it's the source of
> truth for designing the console. The Storybook stories under
> [`stories/`](stories/) remain for reference.

## ARCP client

- [`app/utils/arcp-client.ts`](app/utils/arcp-client.ts) — `createArcpClient()` and
  `arcpWsUrl()` (maps the `http(s)` server URL to `ws(s)`)
- [`app/composables/useArcpClient.ts`](app/composables/useArcpClient.ts) — browser-side
  connect/disconnect over a WebSocket transport
- Tests: [`tests/arcp-client.test.ts`](tests/arcp-client.test.ts) (`pnpm test`) —
  exercises the client over an in-memory transport

## Scripts

| Script                | Description                              |
| --------------------- | ---------------------------------------- |
| `pnpm dev`            | Nuxt dev server (http://localhost:3000)  |
| `pnpm build`          | Production build                         |
| `pnpm test`           | Run vitest                               |
| `pnpm storybook`      | Storybook dev server (http://localhost:6006) |
| `pnpm build-storybook`| Build static Storybook                   |

## Configuration

| Env var                       | Default                 | Description                       |
| ----------------------------- | ----------------------- | --------------------------------- |
| `NUXT_PUBLIC_ARCP_SERVER_URL` | `http://localhost:8080` | ARCP server the console controls. |

(`docker-compose.yml` maps `ARCP_SERVER_URL` → `NUXT_PUBLIC_ARCP_SERVER_URL`.)
