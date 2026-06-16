// Browser timers are plain numbers, but the ARCP SDK calls Node's
// `timer.unref()` / `timer.ref()` to keep timers from holding the process
// open. Make those no-ops so the SDK runs in the browser. Boxing a number
// resolves the method off Number.prototype, so `setTimeout(...).unref()`
// works. Client-only (`.client.ts`).
export default defineNuxtPlugin(() => {
  const proto = Number.prototype as unknown as { unref?: () => unknown; ref?: () => unknown }
  if (typeof proto.unref !== 'function') {
    proto.unref = function (this: number) {
      return this
    }
  }
  if (typeof proto.ref !== 'function') {
    proto.ref = function (this: number) {
      return this
    }
  }
})
