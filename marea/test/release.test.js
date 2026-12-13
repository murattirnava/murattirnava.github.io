import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const read = (name) => readFileSync(new URL('../' + name, import.meta.url), 'utf8')
const name = 'sofra29.html'

test('the quick link boots the exact release without requesting legacy JS or CSS', () => {
  const html = read(name)
  assert(html.includes('<script>' + read('game.js') + '</script>'))
  assert(read('mobile/index.html').includes('<style>' + read('style.css') + '</style>'))
  assert(!html.includes('src="game.js"'))
  assert(!html.includes('href="style.css"'))
  assert(html.includes('<html lang="tr" data-quick>'))
  assert(read('katlar.html').includes('./' + name))
})

test('offline home, old shortcut and direct routes resolve to the same complete build', async () => {
  const scope = 'https://example.com/marea/'
  const handlers = {}
  const self = { registration: { scope }, addEventListener: (event, f) => (handlers[event] = f) }
  const caches = { open: async () => ({ match: async (key) => key }) }
  runInNewContext(read('offline.js'), { URL, self, caches })
  for (const path of [
    '',
    'index.html',
    'katlar.html',
    'gt271.html',
    'vardiya28.html',
    name + '#sofra',
    name,
    name + '?via=app#gt',
    name + '#lobi',
    name + '#resif',
  ]) {
    let result
    handlers.fetch({ request: { url: scope + path, method: 'GET' }, respondWith: (p) => (result = p) })
    assert.equal(await result, scope + name)
  }
})
