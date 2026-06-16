import { describe, expect, it, vi } from 'vitest'
import { ARCPClient } from '@agentruntimecontrolprotocol/sdk'
import {
  MemoryTransport,
  pairMemoryTransports,
} from '@agentruntimecontrolprotocol/sdk/transport'
import type { WireFrame } from '@agentruntimecontrolprotocol/sdk/transport'
import {
  ARCP_CONSOLE_IDENTITY,
  arcpWsUrl,
  createArcpClient,
} from '../app/utils/arcp-client'

describe('arcpWsUrl', () => {
  it('maps http(s) to ws(s)', () => {
    expect(arcpWsUrl('http://localhost:8080')).toBe('ws://localhost:8080')
    expect(arcpWsUrl('https://arcp.example.com')).toBe('wss://arcp.example.com')
  })

  it('strips trailing slashes and passes through ws(s)', () => {
    expect(arcpWsUrl('http://localhost:8080/')).toBe('ws://localhost:8080')
    expect(arcpWsUrl('wss://arcp.example.com/')).toBe('wss://arcp.example.com')
  })

  it('defaults bare hosts to ws://', () => {
    expect(arcpWsUrl('localhost:8080')).toBe('ws://localhost:8080')
  })
})

describe('createArcpClient', () => {
  it('builds an ARCPClient with the console identity and bearer auth', () => {
    const client = createArcpClient()
    expect(client).toBeInstanceOf(ARCPClient)
    expect(client.options.client).toMatchObject(ARCP_CONSOLE_IDENTITY)
    expect(client.options.authScheme).toBe('bearer')
  })

  it('threads the bearer token and identity overrides through', () => {
    const client = createArcpClient({
      token: 'secret-token',
      identity: { principal: 'ops@arcp' },
    })
    expect(client.options.token).toBe('secret-token')
    expect(client.options.client.principal).toBe('ops@arcp')
  })

  it('starts with no negotiated features before connecting', () => {
    const client = createArcpClient()
    expect(Array.isArray(client.negotiatedFeatures)).toBe(true)
    expect(client.negotiatedFeatures).toHaveLength(0)
  })
})

describe('ARCPClient over an in-memory transport', () => {
  it('sends a session.hello when connecting', async () => {
    const [clientSide, serverSide] = pairMemoryTransports()
    const received: WireFrame[] = []
    serverSide.onFrame((frame) => {
      received.push(frame)
    })

    const client = createArcpClient({ token: 'test', handshakeTimeoutMs: 200 })
    // connect() resolves on `session.welcome`, which the stub server never
    // sends — we only assert the outbound handshake, then tear down.
    const connecting = client.connect(clientSide).catch(() => undefined)

    await vi.waitFor(() => expect(received.length).toBeGreaterThan(0))
    expect(received[0]).toMatchObject({ type: 'session.hello' })

    await client.close()
    await connecting
    expect(clientSide).toBeInstanceOf(MemoryTransport)
  })
})
