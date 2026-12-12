// Build a compact walkability grid lazily, then smooth the shortest grid path
// against the actual collision model so the player can round corners naturally.
export function navigatorFor(clear, visible) {
  const width = 169,
    height = 131,
    size = width * height
  const pass = new Uint8Array(size)
  const at = (i) => ({ x: ((i % width) - 84) * 0.4, z: (Math.floor(i / width) - 36) * 0.4 })
  const index = (p) => (Math.round(p.z / 0.4) + 36) * width + Math.round(p.x / 0.4) + 84
  const distance = (a, b) => Math.hypot(b.x - a.x, b.z - a.z)
  for (let i = 0; i < size; i++) {
    const { x, z } = at(i)
    pass[i] = Number(clear(x, z))
  }
  function closest(p, limit, reachable) {
    let slot = -1,
      best = limit
    const center = index(p),
      radius = Math.ceil(limit / 0.4)
    for (let z = -radius; z <= radius; z++)
      for (let x = -radius; x <= radius; x++) {
        const i = center + z * width + x
        if (!pass[i] || reachable?.[i] === -1) continue
        const pos = at(i),
          d = distance(p, pos)
        if (d < best && (limit > 1 || visible(p, pos))) {
          best = d
          slot = i
        }
      }
    return slot
  }
  return (start, goal) => {
    if (clear(goal.x, goal.z) && visible(start, goal)) return [goal]
    const from = closest(start, 0.95)
    let to = closest(goal, 1.8)
    if (from < 0 || to < 0) return []
    const via = new Int32Array(size).fill(-1),
      q = new Int32Array(size)
    via[from] = from
    q[0] = from
    let n = 1
    for (let k = 0; k < n && via[to] === -1; k++) {
      const i = q[k]
      for (const j of [i - 1, i + 1, i + width, i - width]) {
        if (via[j] !== -1 || !pass[j]) continue
        via[j] = i
        q[n++] = j
      }
    }
    // A tap on furniture may project into a small inaccessible pocket behind it.
    if (via[to] === -1) to = closest(goal, 2.6, via)
    if (to < 0) return []
    const path = [at(to)]
    if (clear(goal.x, goal.z) && visible(path[0], goal)) path.unshift(goal)
    for (let k = to; k !== from; k = via[k]) path.push(at(via[k]))
    const result = []
    let p = start
    while (path.length) {
      const j = path.findIndex((point) => visible(p, point))
      if (j < 0) return []
      p = path[j]
      result.push(p)
      path.length = j
    }
    return result
  }
}
