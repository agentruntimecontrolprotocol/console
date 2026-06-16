import type { JobContext } from '@agentruntimecontrolprotocol/sdk'
import { streamChatCompletion } from '../lib/litellm.ts'

export interface ChatInput {
  prompt?: string
  system?: string
  maxTokens?: number
}

/** Flush accumulated text on sentence boundaries (or when it gets long), so
 *  the console's event stream shows readable chunks, not one row per token. */
function sentenceFlusher(emit: (text: string) => Promise<void>) {
  let buf = ''
  const boundary = /[.!?][)"']?\s$/
  return {
    async push(chunk: string): Promise<void> {
      buf += chunk
      if (boundary.test(buf) || buf.length > 160) {
        const out = buf.trim()
        buf = ''
        if (out) await emit(out)
      }
    },
    async flush(): Promise<void> {
      const out = buf.trim()
      buf = ''
      if (out) await emit(out)
    },
  }
}

/**
 * Streams a tier-local completion as ARCP §8.4 result chunks. The reasoning
 * channel surfaces as sentence-sized `thought` events, content as sentence-
 * sized `result_chunk`s, with periodic `progress` and a closing `log`.
 */
export async function chatAgent(input: ChatInput, ctx: JobContext): Promise<void> {
  const prompt = input?.prompt?.trim() || 'Say hello in one sentence.'
  await ctx.status('contacting-model', 'routing to tier-local')

  const stream = ctx.streamResult()
  let text = ''
  let tokens = 0

  const thoughts = sentenceFlusher((t) => ctx.thought(t))
  const result = sentenceFlusher((t) => stream.write(t))

  await streamChatCompletion(
    {
      prompt,
      system: input?.system,
      // gpt-oss:20b burns several hundred tokens reasoning before any visible
      // content — keep this generous or the result comes back empty.
      maxTokens: input?.maxTokens ?? 1024,
      signal: ctx.signal,
    },
    {
      onReasoning: (chunk) => thoughts.push(chunk),
      onToken: async (chunk) => {
        text += chunk
        tokens += 1
        await result.push(chunk)
        if (tokens % 24 === 0) {
          await ctx.progress(tokens, { units: 'tokens', message: 'streaming' })
        }
      },
    },
  )

  await thoughts.flush()
  await result.flush()
  await ctx.log('info', `completed · ${tokens} tokens`, { tokens })

  const summary = text.replace(/\s+/g, ' ').trim().slice(0, 140)
  await stream.finalize(undefined, { summary: summary || 'no content' })
}
