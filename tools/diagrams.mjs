import assert from 'node:assert/strict'
import { existsSync, globSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs'
import { LikeC4 } from 'likec4'
import { markdown } from './mermaid.mjs'

const directory = 'docs/diagrams'
const begin = '<!-- BEGIN generated views -->'
const end = '<!-- END generated views -->'
const notice = '<!-- Generated from architecture/. Do not edit this page directly. -->'

function filesFor(model) {
  const readme = readFileSync('README.md', 'utf8')
  const parts = readme.split(/<!-- (?:BEGIN|END) generated views -->/)
  assert(parts.length === 3 && readme.includes(begin) && readme.indexOf(begin) < readme.indexOf(end),
    'Expected one README view block')
  const index = model.view('index').$view
  const files = new Map()
  const links = []
  for (const { $view: view } of model.views()) {
    if (view.id === 'index') continue
    assert.match(view.id, /^[a-z][a-z0-9-]*$/)
    const path = `${directory}/${view.id}.md`
    links.push(`- [${view.title}](${path})`)
    files.set(path, `${notice}\n\n# ${view.title}\n\n${markdown(view)}\n\n[All views](../../README.md)\n`)
  }
  const block = [`## ${index.title}`, markdown(index), '## Explore the model', links.sort().join('\n')].join('\n\n')
  files.set('README.md', `${parts[0]}${begin}\n${block}\n${end}${parts[2]}`)
  return files
}

function changes(files) {
  const paths = new Set([...files.keys(), ...globSync(`${directory}/*.md`)])
  const pending = new Map()
  for (const path of paths) {
    const before = existsSync(path) ? readFileSync(path, 'utf8') : undefined
    if (path !== 'README.md' && before !== undefined) {
      assert(before.startsWith(notice), `Unexpected hand-written page: ${path}`)
    }
    if (before !== files.get(path)) pending.set(path, files.get(path))
  }
  return pending
}

function sync(pending, write) {
  if (!pending.size) return
  if (!write) throw new Error(`Run bun run generate; stale views: ${[...pending.keys()].join(', ')}`)
  mkdirSync(directory, { recursive: true })
  for (const [path, contents] of pending) {
    if (contents === undefined) unlinkSync(path)
    else writeFileSync(path, contents)
  }
}

const mode = process.argv[2]
assert(['--check', '--write'].includes(mode))
const workspace = await LikeC4.fromWorkspace('architecture', { throwIfInvalid: true })
try {
  const files = filesFor(await workspace.computedModel())
  sync(changes(files), mode === '--write')
} finally {
  await workspace.dispose()
}
