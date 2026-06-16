import { listModels } from './lib/litellm.ts'
import { env } from './lib/env.ts'

// Sanity check: confirm the key reaches LiteLLM and see which models it can
// route to. Should print exactly ['tier-local'] for the scoped console key.
const models = await listModels()
process.stdout.write(`LiteLLM ${env.litellmUrl} · key OK · models=${JSON.stringify(models)}\n`)
