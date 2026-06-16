import type { ARCPClient } from '@agentruntimecontrolprotocol/sdk'
import { WebSocketTransport } from '@agentruntimecontrolprotocol/sdk/transport'
import {
  arcpWsUrl,
  createArcpClient,
  type CreateArcpClientOptions,
} from '../utils/arcp-client'

export type ArcpConnectionStatus = 'idle' | 'connecting' | 'connected' | 'error'

/**
 * Browser-side ARCP session handle. Lazily connects an {@link ARCPClient}
 * over a WebSocket transport derived from the configured server URL.
 *
 * ```ts
 * const arcp = useArcpClient({ token })
 * await arcp.connect()
 * const handle = await arcp.client.value!.submit({ agent: 'echo', input: {} })
 * ```
 */
export function useArcpClient(opts: CreateArcpClientOptions = {}) {
  const { public: cfg } = useRuntimeConfig()
  const url = computed(() => arcpWsUrl(cfg.arcpServerUrl as string))

  const client = shallowRef<ARCPClient | null>(null)
  const status = ref<ArcpConnectionStatus>('idle')
  const error = shallowRef<Error | null>(null)

  async function connect(): Promise<ARCPClient> {
    if (!import.meta.client) {
      throw new Error('ARCP client can only connect in the browser')
    }
    if (client.value) return client.value

    status.value = 'connecting'
    error.value = null
    try {
      // Fall back to the configured bearer token (NUXT_PUBLIC_ARCP_TOKEN)
      // unless the caller passed an explicit one.
      const token = opts.token ?? ((cfg.arcpToken as string) || undefined)
      const next = createArcpClient({ ...opts, ...(token ? { token } : {}) })
      const transport = await WebSocketTransport.connect(url.value)
      await next.connect(transport)
      client.value = next
      status.value = 'connected'
      return next
    } catch (err) {
      error.value = err as Error
      status.value = 'error'
      throw err
    }
  }

  async function disconnect(reason?: string): Promise<void> {
    await client.value?.close(reason)
    client.value = null
    status.value = 'idle'
  }

  onScopeDispose(() => {
    void client.value?.close('console scope disposed')
  })

  return { url, client, status, error, connect, disconnect }
}
