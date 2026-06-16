import type {
  FrameHandler,
  SendableFrame,
  Transport,
  WireFrame,
} from '@agentruntimecontrolprotocol/sdk/transport'

/**
 * Browser-native ARCP transport.
 *
 * The SDK's bundled `WebSocketTransport` imports the Node-only `ws` package
 * and uses its event API, so it can't run in a browser. This implements the
 * same {@link Transport} contract with the browser's global `WebSocket`, so
 * the console can connect to an ARCP runtime directly.
 */
export class BrowserWebSocketTransport implements Transport {
  private handler: FrameHandler | null = null
  private closeHandler: ((err?: Error) => void) | null = null
  private isClosed = false
  // Serialize inbound handler invocations to preserve receive order (the
  // Transport contract requires awaiting each frame before the next).
  private inboundChain: Promise<void> = Promise.resolve()

  private constructor(private readonly socket: WebSocket) {
    socket.addEventListener('message', (ev) => this.handleMessage(ev))
    socket.addEventListener('close', () => this.fireClose())
    socket.addEventListener('error', () => this.fireClose(new Error('WebSocket error')))
  }

  /** Open a client transport; resolves once the socket is OPEN. */
  static connect(url: string): Promise<BrowserWebSocketTransport> {
    return new Promise((resolve, reject) => {
      let socket: WebSocket
      try {
        socket = new WebSocket(url)
      } catch (err) {
        reject(err instanceof Error ? err : new Error(String(err)))
        return
      }
      socket.addEventListener('open', () => resolve(new BrowserWebSocketTransport(socket)), {
        once: true,
      })
      socket.addEventListener(
        'error',
        () => reject(new Error(`WebSocket failed to connect to ${url}`)),
        { once: true },
      )
    })
  }

  get closed(): boolean {
    return this.isClosed || this.socket.readyState === WebSocket.CLOSED
  }

  send(frame: SendableFrame): Promise<void> {
    if (this.socket.readyState !== WebSocket.OPEN) {
      return Promise.reject(new Error('Cannot send: transport is not open'))
    }
    this.socket.send(JSON.stringify(frame))
    return Promise.resolve()
  }

  onFrame(handler: FrameHandler): void {
    this.handler = handler
  }

  onClose(handler: (err?: Error) => void): void {
    this.closeHandler = handler
  }

  close(_reason?: string): Promise<void> {
    if (this.isClosed) return Promise.resolve()
    this.isClosed = true
    try {
      this.socket.close()
    } catch {
      // already closing/closed
    }
    return Promise.resolve()
  }

  private handleMessage(ev: MessageEvent): void {
    const handler = this.handler
    if (!handler) return
    let frame: WireFrame
    try {
      frame = JSON.parse(typeof ev.data === 'string' ? ev.data : String(ev.data)) as WireFrame
    } catch {
      return
    }
    this.inboundChain = this.inboundChain.then(() => handler(frame)).catch(() => {})
  }

  private fireClose(err?: Error): void {
    this.isClosed = true
    const handler = this.closeHandler
    this.closeHandler = null
    handler?.(err)
  }
}
