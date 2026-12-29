import assert from 'node:assert/strict'

// Emit a deliberately small GitHub-safe subset, not a parser for LikeC4's .mmd.
// Reject constructs we cannot preserve instead of silently changing the model.
function label(text) {
  assert.match(text, /^[\p{L}\p{N} .,'()/:+_-]+$/u, `Unsupported diagram label: ${text}`)
  return text
}

function participant(node) {
  assert.match(node.id, /^[a-zA-Z][a-zA-Z0-9_]*$/)
  assert.equal(node.parent, null, `Nested node in flat view: ${node.id}`)
  return `n_${node.id}`
}

function flowchart(view) {
  const lines = [`flowchart ${view.autoLayout.direction}`]
  for (const node of view.nodes) {
    const status = node.tags.length ? ` (${node.tags.join(', ')})` : ''
    lines.push(`  ${participant(node)}["${label(node.title + status)}"]`)
  }
  for (const edge of view.edges) {
    lines.push(`  n_${edge.source} -->|"${label(edge.label)}"| n_${edge.target}`)
  }
  return lines
}

function sequence(view) {
  assert.equal(view.variant, 'sequence', 'Use "variant sequence" for ordered interactions')
  const lines = ['sequenceDiagram', '  autonumber']
  for (const node of view.nodes) {
    lines.push(`  participant ${participant(node)} as ${label(node.title)}`)
  }
  const steps = new Map(view.edges.map(edge => [edge.id, edge]))
  for (const id of view.flow) {
    const edge = steps.get(id)
    assert(edge, `Expected a single ordered step, got ${JSON.stringify(id)}`)
    // LikeC4 resolves both arrow directions to the actual sender and receiver.
    const arrow = edge.dir === 'back' ? '-->>' : '->>'
    lines.push(`  n_${edge.source}${arrow}n_${edge.target}: ${label(edge.label)}`)
    steps.delete(id)
  }
  assert.equal(steps.size, 0, 'Unordered sequence messages')
  return lines
}

export function markdown(view) {
  assert(['element', 'dynamic'].includes(view._type), `Unsupported view: ${view.id}`)
  assert(view.title && view.description?.txt, `Missing title or plain description: ${view.id}`)
  const lines = view._type === 'dynamic' ? sequence(view) : flowchart(view)
  return `${view.description.txt}\n\n\`\`\`mermaid\n${lines.join('\n')}\n\`\`\``
}
