// Web Crypto shim for `node:crypto`, used by the bundle in place of Node's
// crypto. `ulid` (the SDK's id generator) calls `randomBytes(1).readUInt8()`;
// other call sites may use `randomBytes(n).toString('hex')` or `randomUUID()`.
// Backed by `globalThis.crypto` (present in browsers and Node 20+), so it is
// safe in both the client and SSR bundles. Aliased in nuxt.config.ts.

const wc: Crypto = (globalThis as unknown as { crypto: Crypto }).crypto

type NodeBytes = Uint8Array & {
  readUInt8: (offset?: number) => number
  toString: (encoding?: string) => string
}

export function randomBytes(size = 0): NodeBytes {
  const arr = new Uint8Array(size) as NodeBytes
  if (size > 0) wc.getRandomValues(arr)
  arr.readUInt8 = (offset = 0) => arr[offset] ?? 0
  arr.toString = (encoding?: string): string => {
    if (encoding === 'hex') {
      return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('')
    }
    if (encoding === 'base64') {
      let s = ''
      for (const b of arr) s += String.fromCharCode(b)
      return btoa(s)
    }
    return Array.from(arr).join(',')
  }
  return arr
}

export function randomUUID(): string {
  return wc.randomUUID()
}

export function getRandomValues<T extends ArrayBufferView | null>(arr: T): T {
  return wc.getRandomValues(arr as unknown as ArrayBufferView) as unknown as T
}

export const webcrypto = wc

export default { randomBytes, randomUUID, getRandomValues, webcrypto }
