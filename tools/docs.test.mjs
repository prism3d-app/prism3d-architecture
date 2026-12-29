import assert from 'node:assert/strict'
import { existsSync, globSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import test from 'node:test'

test('relative Markdown links point to local files', () => {
  for (const path of globSync(['*.md', 'docs/**/*.md'])) {
    const text = readFileSync(path, 'utf8')
    for (const [, href] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (href.startsWith('https://') || href.startsWith('#')) continue
      const file = resolve(dirname(path), href.split('#')[0])
      assert(existsSync(file), `Broken link from ${path} to ${href}`)
    }
  }
})

test('ecosystem decisions follow the template and are indexed', () => {
  const index = readFileSync('docs/adr/README.md', 'utf8')
  const sections = path => readFileSync(path, 'utf8').match(/^## .+$/gm)
  const template = sections('docs/adr/template.md')
  const numbers = new Set()
  for (const file of globSync('*.md', { cwd: 'docs/adr' })) {
    if (file === 'README.md' || file === 'template.md') continue
    assert.match(file, /^\d{4}-[a-z0-9-]+\.md$/)
    const number = file.slice(0, 4)
    assert(!numbers.has(number), `Duplicate ARCH-${number}`)
    numbers.add(number)
    assert(index.includes(`](${file})`), `Unlisted record: ${file}`)
    assert.deepEqual(sections(`docs/adr/${file}`), template)
  }
})
