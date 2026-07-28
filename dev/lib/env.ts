import { fileURLToPath } from 'node:url'

// Load dev/.env (gitignored) when present; otherwise fall through to the
// ambient environment (docker compose / CI can pass the vars directly).
try {
  process.loadEnvFile(fileURLToPath(new URL('../.env', import.meta.url)))
} catch {
  // no dev/.env — rely on process.env
}

function required(name: string): string {
  const value = process.env[name]
  if (value === undefined || value === '') {
    throw new Error(
      `Missing required env var ${name}. Copy dev/.env.example to dev/.env and fill it in.`,
    )
  }
  return value
}

export const env = {
  /** LiteLLM proxy base (OpenAI-compatible). LAN-only — needs the VPN/home net. */
  litellmUrl: (process.env.LITELLM_URL ?? 'https://litellm.octet.stream').replace(/\/+$/, ''),
  /** Virtual key scoped to tier-local. Never logged. */
  litellmKey: required('LITELLM_KEY'),
  /** Model alias routed to spruce's Ollama (gpt-oss:20b, $0). */
  litellmModel: process.env.LITELLM_MODEL ?? 'tier-local',
  /**
   * gpt-oss reasoning effort. `low` keeps the reasoning channel short so
   * visible content reliably arrives within the token budget (and jobs stay
   * snappy for the live feed). Set to `medium`/`high` for richer thoughts.
   */
  litellmReasoningEffort: process.env.LITELLM_REASONING_EFFORT ?? 'low',
  /** Host/port the dev ARCP runtime binds. */
  arcpHost: process.env.ARCP_HOST ?? '127.0.0.1',
  arcpPort: Number(process.env.ARCP_PORT ?? 7893),
  /** Bearer token the runtime accepts and the driver/console present. */
  arcpToken: process.env.ARCP_TOKEN ?? 'dev-token',
} as const

/** ws:// URL the driver (and the console) connect to. */
export const arcpWsUrl = `ws://${env.arcpHost}:${env.arcpPort}`
