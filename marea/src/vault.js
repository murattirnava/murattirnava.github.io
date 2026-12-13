// Keep v1 JSON portable. The beta only reads the production key when seeding slot 1.
import { validSave, fresh, quote, mission } from './engine.js'
export function parseCareer(raw) {
  if (!raw || raw.length > 2000000) return
  try {
    const s = JSON.parse(raw)
    if (!validSave(s)) return
    quote(s)
    mission(s)
    return s
  } catch {}
}
export function vault(storage, key, legacy) {
  let expected, recovered = false
  const backup = key + '.backup'
  function load() {
    expected = storage.getItem(key)
    const primary = parseCareer(expected)
    if (primary) return primary
    const spare = storage.getItem(backup)
    const fallback = parseCareer(spare)
    if (fallback) {
      recovered = true
      return fallback
    }
    if (expected !== null || spare !== null) throw Error('damaged')
    const prior = legacy && storage.getItem(legacy)
    if (prior) {
      const migrated = parseCareer(prior)
      if (!migrated) throw Error('legacy')
      write(migrated)
      return migrated
    }
    return fresh()
  }
  function write(s) {
    const value = JSON.stringify(s)
    if (storage.getItem(key) !== expected) throw Error('stale')
    if (expected === value) return
    if (!parseCareer(value)) throw Error('invalid')
    if (expected && !recovered && parseCareer(expected)) storage.setItem(backup, expected)
    else if (!storage.getItem(backup)) storage.setItem(backup, value)
    storage.setItem(key, value)
    expected = value
    recovered = false
  }
  return {load, write, recovered:()=>recovered}
}
