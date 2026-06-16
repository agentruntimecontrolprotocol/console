import { env } from './env.ts'

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * POST a chat completion, retrying on 5xx (the tier-local 20b model returns
 * 502 while Ollama cold-starts it). Returns a streaming response body.
 */
async function fetchChatCompletion(
  body: unknown,
  signal: AbortSignal | undefined,
  attempts = 3,
): Promise<Response> {
  for (let attempt = 1; ; attempt += 1) {
    const res = await fetch(`${env.litellmUrl}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${env.litellmKey}`,
        'content-type': 'application/json',
        accept: 'text/event-stream',
      },
      body: JSON.stringify(body),
      ...(signal ? { signal } : {}),
    })
    if (res.ok && res.body !== null) return res

    const retryable = res.status >= 500 && attempt < attempts
    const detail = await res.text().catch(() => '')
    await res.body?.cancel().catch(() => {})
    if (!retryable) {
      throw new Error(`LiteLLM ${res.status} ${res.statusText}: ${detail.slice(0, 200)}`)
    }
    await sleep(1500 * attempt) // linear backoff while the model warms
  }
}

export interface StreamArgs {
  prompt: string
  system?: string | undefined
  maxTokens?: number | undefined
  signal?: AbortSignal | undefined
}

export interface StreamCallbacks {
  /** Visible content deltas (the assembled answer). */
  onToken: (chunk: string) => void | Promise<void>
  /** Reasoning-channel deltas, when the model emits them (gpt-oss does). */
  onReasoning?: (chunk: string) => void | Promise<void>
}

/**
 * Stream an OpenAI-compatible chat completion from LiteLLM (tier-local).
 * Parses the SSE response, forwarding content deltas to `onToken` and any
 * reasoning-channel deltas to `onReasoning`. Resolves with the full content.
 */
export async function streamChatCompletion(
  args: StreamArgs,
  cb: StreamCallbacks,
): Promise<string> {
  const messages: Array<{ role: string; content: string }> = []
  if (args.system) messages.push({ role: 'system', content: args.system })
  messages.push({ role: 'user', content: args.prompt })

  const res = await fetchChatCompletion(
    {
      model: env.litellmModel,
      messages,
      stream: true,
      // gpt-oss:20b spends budget on its reasoning channel first — keep this
      // comfortably above a handful of tokens or `content` comes back empty.
      max_tokens: args.maxTokens ?? 512,
      // Cap reasoning so visible content arrives within the budget.
      reasoning_effort: env.litellmReasoningEffort,
    },
    args.signal,
  )

  const reader = res.body!.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let full = ''

  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })

    let nl: number
    while ((nl = buffer.indexOf('\n')) !== -1) {
      const line = buffer.slice(0, nl).trim()
      buffer = buffer.slice(nl + 1)
      if (!line.startsWith('data:')) continue

      const data = line.slice('data:'.length).trim()
      if (data === '[DONE]') return full

      let json: any
      try {
        json = JSON.parse(data)
      } catch {
        continue
      }

      const delta = json?.choices?.[0]?.delta ?? {}
      const reasoning: unknown = delta.reasoning_content ?? delta.reasoning
      if (typeof reasoning === 'string' && reasoning.length > 0) {
        await cb.onReasoning?.(reasoning)
      }
      const content: unknown = delta.content
      if (typeof content === 'string' && content.length > 0) {
        full += content
        await cb.onToken(content)
      }
    }
  }

  return full
}

/** List the model aliases the configured key can route to (`/v1/models`). */
export async function listModels(): Promise<string[]> {
  const res = await fetch(`${env.litellmUrl}/v1/models`, {
    headers: { authorization: `Bearer ${env.litellmKey}` },
  })
  if (!res.ok) {
    throw new Error(`LiteLLM ${res.status} ${res.statusText} on /v1/models`)
  }
  const body = (await res.json()) as { data?: Array<{ id?: string }> }
  return (body.data ?? []).map((m) => m.id ?? '').filter(Boolean)
}
