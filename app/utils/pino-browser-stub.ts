// Browser stub for `pino` (the SDK's internal logger).
//
// `pino/browser.js` is CJS and trips Vite's default-export interop in the
// client bundle. The SDK only needs a pino-shaped factory (level methods +
// `child()`); console logging isn't needed in the browser, so this is a
// faithful no-op. Aliased in nuxt.config.ts.

type LogFn = (...args: unknown[]) => void

export interface PinoLike {
  trace: LogFn
  debug: LogFn
  info: LogFn
  warn: LogFn
  error: LogFn
  fatal: LogFn
  silent: LogFn
  child: (bindings?: unknown) => PinoLike
  level: string
}

function makeLogger(level = 'info'): PinoLike {
  const noop: LogFn = () => {}
  return {
    trace: noop,
    debug: noop,
    info: noop,
    warn: noop,
    error: noop,
    fatal: noop,
    silent: noop,
    child: () => makeLogger(level),
    level,
  }
}

function pino(opts?: { level?: string }): PinoLike {
  return makeLogger(opts?.level ?? 'info')
}

// pino exposes these as statics; provide harmless no-ops in case any are read.
pino.stdSerializers = {} as Record<string, unknown>
pino.stdTimeFunctions = {} as Record<string, unknown>
pino.levels = { values: {}, labels: {} } as Record<string, unknown>

export default pino
