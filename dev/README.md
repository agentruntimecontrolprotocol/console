# `dev/` — local ARCP runtime + traffic driver

A development harness that feeds the console **real** live data. It is two
roles, not a mock:

| File | Role | What it is |
| --- | --- | --- |
| [`runtime.ts`](./runtime.ts) | **server** | An `ARCPServer` over WebSocket hosting two agents. The console connects here. |
| [`driver.ts`](./driver.ts) | **dev client** | A second `ARCPClient` that submits varied jobs on a loop, so there's a live mix of running / completed / failed even when nobody's clicking. |

Both are the real SDK code paths — the runtime just calls the free
`tier-local` model (gpt-oss:20b on spruce's Ollama, $0) instead of a paid one.
Higher fidelity than any mock, and it doubles as an e2e/Playwright backend and
demo-data source.

```
dev/
  runtime.ts        # ARCPServer + startWebSocketServer
  driver.ts         # ARCPClient submitting jobs on a loop
  probe.ts          # one-shot: GET /v1/models to verify the key + scope
  agents/
    chat.ts         # streams a tier-local completion as §8.4 result chunks
    flaky.ts        # always fails — feeds the failed-job view
  lib/
    litellm.ts      # OpenAI-compatible SSE streaming + /v1/models
    env.ts          # loads dev/.env, validates LITELLM_KEY
```

## Setup

LiteLLM is LAN-only, so run this on the home network / VPN.

```bash
cp dev/.env.example dev/.env     # then paste the scoped LITELLM_KEY into dev/.env
pnpm install                     # picks up tsx + concurrently
pnpm dev:probe                   # expect: models=["tier-local"]
```

`dev/.env` is gitignored (repo-wide `.env` rule).

## Run

```bash
pnpm dev:runtime    # ARCP server on ws://127.0.0.1:7893
pnpm dev:drive      # ambient traffic (separate terminal)
pnpm dev:all        # nuxt + runtime together (add the driver yourself when you want traffic)
```

The console's default `NUXT_PUBLIC_ARCP_SERVER_URL` (`http://localhost:7893`)
already points here. To authenticate, set `NUXT_PUBLIC_ARCP_TOKEN=dev-token`
(matching `ARCP_TOKEN`) in the console's `.env`.

## Agents

- **`chat`** — streams a `tier-local` completion as ARCP §8.4 `result_chunk`
  events, surfaces the model's reasoning channel as `thought` events, and
  emits periodic `progress`. Input: `{ prompt?, system?, maxTokens? }`.
- **`flaky`** — always throws `InternalError` after a short delay, producing a
  `job.error` terminal state.

## Promote later?

If this grows into a canonical public "ARCP demo runtime" that every SDK's
examples point at, lift `dev/` out into its own repo with `git subtree split`.
Until then it lives with its only consumer.
