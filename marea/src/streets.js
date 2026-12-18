// The district is a street graph. Junctions support turn requests, navigation
// rounds corners along the right lane, and the player controls speed.
export const places = [
  ['Marea Bodrum', 'Otel', -90, 0, 'Hotel'],
  ['Yat limanı', 'Marina', 71, 0, 'Sailboat'],
  ['Luna Collection', 'Rakip otel', -144, -56, 'Handshake'],
  ['Riva Hotels', 'Rakip otel', 144, -56, 'Handshake'],
  ['Belediye', 'Arsa ihaleleri', -68, -112, 'Landmark'],
  ['Yel değirmeni', 'Arsa 01', -69, -224, 'Construction'],
  ['Badem tepesi', 'Arsa 02', 66, -224, 'Construction'],
  ['Kale manzarası', 'Arsa 03', 144, -166, 'Construction'],
  ['Kale meydanı', 'Çarşı', 70, -112, 'MapPin'],
  ['Değirmenler', 'Seyir terası', -144, -170, 'Sunset'],
]
export const nodes = places.map((a) => a.slice(2, 4))
export const xs = [-144, 0, 144],
  zs = [0, -112, -224]
for (const z of zs) for (const x of xs) nodes.push([x, z])
const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1])
const unit = (a, b) => [(b[0] - a[0]) / dist(a, b), (b[1] - a[1]) / dist(a, b)]
const shift = ([x, z], [dx, dz], n, side = 0) => [x + n * dx - side * dz, z + n * dz + side * dx]
export const neighbors = nodes.map(([x, z], i) =>
  nodes.flatMap(([u, v], j) => {
    if (i === j || !((u === x && xs.includes(x)) || (v === z && zs.includes(z)))) return []
    return nodes.some(([a, b]) =>
      u === x ? a === x && (z - b) * (v - b) < 0 : b === z && (x - a) * (u - a) < 0,
    )
      ? []
      : [j]
  }),
)
export function shortest(a, b, avoid = -1) {
  const costs = nodes.map(() => Infinity),
    paths = nodes.map(() => []),
    seen = new Set()
  costs[a] = 0
  paths[a] = [a]
  for (let k = 0; k < nodes.length; k++) {
    let v = -1
    for (let i = 0; i < nodes.length; i++) if (!seen.has(i) && costs[i] < (costs[v] ?? Infinity)) v = i
    if (v < 0) break
    if (v === b) return paths[v]
    seen.add(v)
    for (const i of neighbors[v]) {
      if (v === a && i === avoid) continue
      const c = costs[v] + dist(nodes[v], nodes[i])
      if (c < costs[i]) {
        costs[i] = c
        paths[i] = paths[v].concat(i)
      }
    }
  }
  return []
}
export const direction = (i, j, k) => {
  const [a, b] = unit(nodes[i], nodes[j]),
    [c, d] = unit(nodes[j], nodes[k])
  return a * d - b * c
}
export function pathFor(seq, lane = 1.95) {
  const points = [],
    turns = []
  let len = 0
  function add(v) {
    const prev = points.at(-1)
    if (prev) len += dist(prev, v)
    points.push([...v, len])
  }
  const first = nodes[seq[0]],
    last = nodes[seq.at(-1)]
  add(shift(first, unit(first, nodes[seq[1]]), 0, lane))
  for (let j = 1; j < seq.length - 1; j++) {
    const a = nodes[seq[j - 1]],
      b = nodes[seq[j]],
      c = nodes[seq[j + 1]],
      incoming = unit(a, b),
      out = unit(b, c)
    const sign = direction(seq[j - 1], seq[j], seq[j + 1])
    const start = shift(b, incoming, -11, lane),
      end = shift(b, out, 11, lane)
    add(start)
    if (seq[j] >= 10) turns.push({ at: len, index: j, sign })
    if (!sign) {
      add(end)
      continue
    }
    // A quarter-circle with exact tangents at both ends, sampled by arc length.
    const bend = turns.at(-1),
      radius = 11 - sign * lane
    for (let i = 1; i <= 48; i++) {
      const angle = (i * Math.PI) / 96
      add(start.map((v, k) => v + radius * (incoming[k] * Math.sin(angle) + out[k] * (1 - Math.cos(angle)))))
    }
    bend.end = len
  }
  add(shift(last, unit(nodes[seq.at(-2)], last), 0, lane))
  return { seq, points, turns, len }
}
function along(path, d) {
  const a = path.points
  let i = 0,
    j = a.length - 1
  while (j - i > 1) {
    const m = (i + j) >> 1
    if (a[m][2] <= d) i = m
    else j = m
  }
  const [x, z, t] = a[i],
    dx = a[j][0] - x,
    dz = a[j][1] - z,
    u = Math.max(0, Math.min(1, (d - t) / (a[j][2] - t)))
  return { x: x + dx * u, z: z + dz * u, yaw: Math.atan2(dx, -dz) }
}
export function sample(path, d) {
  d = Math.max(0, Math.min(path.len, d))
  const p = along(path, d),
    before = along(path, d - 1.38),
    after = along(path, d + 1.38)
  p.yaw = Math.atan2(after.x - before.x, before.z - after.z)
  return p
}
const deltaAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a))
export function chassis(r) {
  const at = sample(r.path, r.d),
    future = sample(r.path, r.d + 3.6),
    rear = sample(r.path, r.d - 1.54)
  const curvature = deltaAngle(future.yaw - rear.yaw) / 5.14
  const bend = r.path.turns.find((b) => b.sign && b.at - 24 < r.d && b.end > r.d)
  return {
    ...at,
    vip: r.vip,
    speed: r.speed,
    wheel: r.wheel || 0,
    braking: r.braking,
    reverse: !!r.reverse,
    steering: Math.atan(2.78 * curvature),
    roll: Math.max(-0.088, Math.min(0.088, r.speed * r.speed * curvature * 0.0046)),
    signal: bend?.sign || 0,
    look: deltaAngle(sample(r.path, r.d + 5.8).yaw - at.yaw),
  }
}
export function startDrive(from, to, day, vip = false) {
  if (from === to || !places[from] || !places[to]) return
  return {
    day,
    from,
    to,
    vip,
    path: pathFor(shortest(from, to)),
    d: 0,
    speed: 0,
    rough: 0,
    done: false,
    cruise: true,
  }
}
export const junction = (r) => r.path.turns.find((v) => v.at > r.d + 0.1)
export function turns(r) {
  const t = junction(r)
  if (!t) return []
  const a = r.path.seq[t.index - 1],
    b = r.path.seq[t.index]
  return neighbors[b].filter((id) => id !== a).map((next) => ({ next, sign: direction(a, b, next) }))
}
// Rebuild only the untravelled part, preserving the wheel position at the fork.
export function chooseTurn(r, sign) {
  const step = junction(r),
    next = turns(r).find((v) => v.sign === sign)?.next
  if (next === undefined || r.done) return false
  const prefix = r.path.seq.slice(0, step.index + 1)
  if (r.roam) {
    r.path = pathFor(nextStop([...prefix, next]))
    r.to = r.path.seq.at(-1)
    return true
  }
  const tail = r.to === next ? [next] : shortest(next, r.to, prefix.at(-1))
  if (!tail.length) return false
  r.path = pathFor(prefix.concat(tail))
  return true
}
export function gear(r) {
  if(!r || r.done || Math.abs(r.speed)>.35) return false
  r.speed=0
  r.reverse=!r.reverse
  r.cruise=false
  return true
}
export function tickDrive(r, gas, brake, dt, sport=false) {
  if (r.done) return
  let left = Math.min(0.25, dt)
  while (left > 0) {
    const delta = Math.min(1 / 60, left)
    left -= delta
    if(r.reverse){
      r.braking=brake
      r.speed=brake?Math.min(0,r.speed+16*delta):gas?Math.max(-4,r.speed-4*delta):Math.min(0,r.speed+3*delta)
      const step=Math.max(-r.d,r.speed*delta)
      r.d+=step
      r.wheel=(r.wheel||0)+step/.363
      if(!r.d) r.speed=0
      continue
    }
    let target = brake ? 0 : gas ? 23 : r.cruise ? 12 : 0
    const bend = r.path.turns.find((b) => b.sign && b.end > r.d)
    if (bend) {
      const v = gas ? 13.2 : bend.sign > 0 ? 6.65 : 8.15
      target = Math.min(target, Math.sqrt(v * v + 2 * 7 * Math.max(0, bend.at - r.d)))
    }
    if (!r.roam || r.park) target = Math.min(target, Math.sqrt(2 * 8 * (r.path.len - r.d)))
    r.braking = brake || r.speed > target + 0.035
    r.speed += Math.max(-19 * delta, Math.min((sport?10:8) * delta, target - r.speed))
    const t = junction(r)
    r.d += r.speed * delta
    r.wheel = ((r.wheel || 0) + (r.speed * delta) / 0.363) % (Math.PI * 2)
    if (t && r.d >= t.at - 0.1 && (r.speed > 16.67 || (t.sign && r.speed > 11.2))) r.rough++
    if (r.d >= r.path.len) {
      if (r.roam && !r.park) {
        const carry = r.d - r.path.len
        Object.assign(r, roam(r.to, r.day, r.path.seq.at(-2)), { d: carry, speed: r.speed, cruise: r.cruise })
      } else {
        r.done = true
        r.d = r.path.len
        r.speed = 0
        break
      }
    }
  }
}
// Continue through the next junction without reversing. Stop points split roads
// so a long cruise can reuse one small path at a time.
function nextStop(seq) {
  while (seq.at(-1) >= 10) {
    const prev = seq.at(-2),
      cur = seq.at(-1),
      choices = neighbors[cur].filter((n) => n !== prev)
    const straight = choices.find((n) => !direction(prev, cur, n))
    seq.push(straight ?? choices[0])
  }
  return seq
}
export function roam(from, day, prev = -1) {
  const first = neighbors[from].find((n) => n !== prev && (prev !== -1 || from !== 0 || n === 11))
  const path = pathFor(nextStop([from, first]))
  return {
    day,
    from,
    to: path.seq.at(-1),
    vip: false,
    path,
    d: 0,
    speed: 0,
    rough: 0,
    done: false,
    cruise: true,
    roam: true,
    park: false,
  }
}
