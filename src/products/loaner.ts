/** Loaner (github.com/escalay/loaner): disposable Linux machines for AI agents. Its docs/telemetry.md explains each field. */
import { choice, count, days, flag, type Product } from '../schema.js'

export const loaner: Product = {
  title: 'Loaner',
  repo: 'escalay/loaner',
  funnel: [
    { label: 'Made a machine', field: 'machines' },
    { label: 'Ran a command', field: 'commands' },
    { label: 'Made a key', field: 'keys' },
    { label: 'Connected an agent', field: 'agents' },
  ],
  schemas: {
    1: {
      // Where it runs
      install: choice('compose', 'coolify', 'docker', 'source', 'other'),
      arch: choice('x64', 'arm64', 'other'),
      age: days,
      https: flag,
      // What it runs machines on
      containers: flag,
      wasm: flag,
      gvisor: flag,
      engines: count,
      // Who may use it
      auth: choice('keys', 'open'),
      oauth: flag,
      keys: count,
      agents: count,
      // Use, over the last 7 days
      machines: count,
      machines_container: count,
      machines_wasm: count,
      commands: count,
      forks: count,
      snapshots: count,
      apps: count,
      // What it holds now
      machines_running: count,
      templates: count,
      shared_ports: count,
      webhooks: count,
    },
  },
}
