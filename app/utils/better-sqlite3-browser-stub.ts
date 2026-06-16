// Browser stub for the Node-only `better-sqlite3` package.
//
// The SDK's core barrel re-exports its SQLite-backed event log, which imports
// `better-sqlite3` (→ `util.promisify`, native bindings) and crashes the
// browser bundle at load. The console's client never constructs an event log
// in the browser, so this satisfies the import without bundling the native
// module.
//
// Aliased in nuxt.config.ts (vite.resolve.alias `better-sqlite3`).

export default class Database {
  constructor() {
    throw new Error('better-sqlite3 is not available in the browser')
  }
}
