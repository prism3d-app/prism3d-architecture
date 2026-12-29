import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { markdown } from './mermaid.mjs'

test('an ordered view follows flow IDs, not layout order, and preserves replies', () => {
  const view = {
    _type: 'dynamic', variant: 'sequence', title: 'Example', description: { txt: 'One job' },
    nodes: [{ id: 'caller', parent: null, title: 'Host' }, { id: 'worker', parent: null, title: 'Worker' }],
    edges: [
      { id: 'two', source: 'worker', target: 'caller', label: 'Result', dir: 'back' },
      { id: 'one', source: 'caller', target: 'worker', label: 'Input' },
    ],
    flow: ['one', 'two'],
  }
  assert.match(markdown(view), /n_caller->>n_worker: Input\n  n_worker-->>n_caller: Result/)
  assert.throws(() => markdown({ ...view, flow: ['one'] }), /Unordered/)
  assert.throws(() => markdown({ ...view, flow: [['one', 'two']] }), /single ordered step/)
})

test('a model change requires regeneration, and removed views leave no orphan page', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'architecture-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  const readme = join(cwd, 'README.md')
  writeFileSync(readme, '# Example\n<!-- BEGIN generated views -->\n<!-- END generated views -->\n')
  mkdirSync(join(cwd, 'architecture'))
  const model = join(cwd, 'architecture/example.c4')
  writeFileSync(model, `
    specification { element app }
    model {
      editor = app 'Editor'
      sdk = app 'SDK'
      editor -> sdk 'Prepares a plate'
    }
    views {
      view index { title 'Overview' description 'Sample' include * }
      view target { title 'Detail' description 'Sample' include sdk }
    }
  `)
  const run = mode => spawnSync(process.execPath, [join(import.meta.dirname, 'diagrams.mjs'), mode],
    { cwd, encoding: 'utf8' })
  const generate = () => {
    const result = run('--write')
    assert.equal(result.status, 0, result.stderr)
  }
  generate()
  const original = readFileSync(readme, 'utf8')
  writeFileSync(model, readFileSync(model, 'utf8').replace('Prepares a plate', 'Arranges a plate'))
  const stale = run('--check')
  assert.notEqual(stale.status, 0)
  assert.match(stale.stderr, /stale views: README.md/)
  assert.equal(readFileSync(readme, 'utf8'), original)
  generate()
  assert.match(readFileSync(readme, 'utf8'), /Arranges a plate/)
  const extra = join(cwd, 'docs/diagrams/obsolete.md')
  cpSync(join(cwd, 'docs/diagrams/target.md'), extra)
  assert.match(run('--check').stderr, /obsolete.md/)
  generate()
  assert.equal(run('--check').status, 0)
})
