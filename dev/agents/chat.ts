import type { JobContext } from '@agentruntimecontrolprotocol/sdk'
import { streamChatCompletion } from '../lib/litellm.ts'

export interface ChatInput {
  prompt?: string
  system?: string
  maxTokens?: number
}

/**
 * Streams a tier-local completion as ARCP §8.4 result chunks, surfacing the
 * model's reasoning channel as `thought` events and emitting periodic
 * `progress`. Returns nothing — the terminal `job.result` is emitted by
 * `ResultStream.finalize`, so the runtime must not re-emit one.
 */
export async function chatAgent(input: ChatInput, ctx: JobContext): Promise<void> {
  const prompt = input?.prompt?.trim() || 'Say hello in one sentence.'
  await ctx.status('contacting-model', 'routing to tier-local')

  const stream = ctx.streamResult()
  let text = ''
  let tokens = 0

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
      onReasoning: (chunk) => ctx.thought(chunk),
      onToken: async (chunk) => {
        text += chunk
        tokens += 1
        await stream.write(chunk)
        if (tokens % 16 === 0) {
          await ctx.progress(tokens, { units: 'tokens', message: 'streaming' })
        }
      },
    },
  )

  const summary = text.replace(/\s+/g, ' ').trim().slice(0, 140)
  await stream.finalize(undefined, { summary: summary || 'no content' })
}
