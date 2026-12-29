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

function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'architecture-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  const readme = join(cwd, 'README.md')
  writeFileSync(readme, '# Example\n<!-- BEGIN generated views -->\n<!-- END generated views -->\n')
  mkdirSync(join(cwd, 'architecture'))
  const model = join(cwd, 'architecture/example.c4')
  cpSync(join(import.meta.dirname, 'fixtures/example.c4'), model)
  const run = mode => spawnSync(process.execPath, [join(import.meta.dirname, 'diagrams.mjs'), mode],
    { cwd, encoding: 'utf8' })
  const generate = () => {
    const result = run('--write')
    assert.equal(result.status, 0, result.stderr)
  }
  return { cwd, readme, model, run, generate }
}

test('the index and individual pages distinguish today from the target', t => {
  const { cwd, readme, model, run, generate } = fixture(t)
  generate()
  const original = readFileSync(readme, 'utf8')
  assert.match(original, /## Today\n\n### Services\n\n- \[As built\]\(docs\/diagrams\/running\.md\)/)
  assert.match(original, /## Target\n\n### Services\n\n- \[Detail\]\(docs\/diagrams\/target\.md\)/)
  assert.match(readFileSync(join(cwd, 'docs/diagrams/target.md'), 'utf8'), /^# Target: Detail$/m)
  writeFileSync(model, readFileSync(model, 'utf8').replace('Today / Services', 'Services'))
  assert.match(run('--write').stderr, /Use Today .* or Target/)
  assert.equal(readFileSync(readme, 'utf8'), original)
})

test('a model change requires regeneration without changing files during checks', t => {
  const { readme, model, run, generate } = fixture(t)
  generate()
  const original = readFileSync(readme, 'utf8')
  writeFileSync(model, readFileSync(model, 'utf8').replace('Prepares a plate', 'Arranges a plate'))
  const stale = run('--check')
  assert.notEqual(stale.status, 0)
  assert.match(stale.stderr, /stale views: README.md/)
  assert.equal(readFileSync(readme, 'utf8'), original)
  generate()
  assert.match(readFileSync(readme, 'utf8'), /Arranges a plate/)
})

test('only generated pages can be cleaned up as orphans', t => {
  const { cwd, run, generate } = fixture(t)
  generate()
  const extra = join(cwd, 'docs/diagrams/obsolete.md')
  cpSync(join(cwd, 'docs/diagrams/target.md'), extra)
  assert.match(run('--check').stderr, /obsolete.md/)
  generate()
  assert.equal(run('--check').status, 0)
  writeFileSync(extra, 'Not a generated page')
  assert.match(run('--write').stderr, /Unexpected hand-written page/)
  assert.equal(readFileSync(extra, 'utf8'), 'Not a generated page')
})
