import { hit, target, eligible } from './supper.js'
import * as T from 'three'
import { horizon, batch } from './bay.js'
import { guests } from './world.js'
import { visitor } from './staff.js'
const { PI, sin, cos } = Math
const tau = 2 * PI
function parts(g) {
  const { part, flush } = batch(g)
  const box = (x, y, z, w, h, d, c, ...rot) => part('block', c, x, y, z, w, h, d, ...rot)
  const round = (x, y, z, w, h, d, c, ...rot) => part('oval', c, x, y, z, w, h, d, ...rot)
  const pole = (x, y, z, w, h, c, ...rot) => part('pole', c, x, y, z, w, h, w, ...rot)
  const shine = (x, y, z, w, h, d, c = 0xffe3a6) => part('light', c, x, y, z, w, h, d)
  return { box, round, pole, flush, shine, part }
}
const oak = 0x6f402b,
  teak = 0x9e603a,
  ink = 0x162634,
  sage = 0x22504a,
  brass = 0xca9047,
  ivory = 0xffefd7
function plate(id) {
  const g = new T.Group(),
    { round, pole, flush } = parts(g)
  pole(0, 0.014, 0, 0.41, 0.021, brass)
  pole(0, 0.032, 0, 0.404, 0.026, ivory)
  const c = [0xebba73, 0xfbd481, 0xe5bc68, 0xf37911, 0xe9eadb, 0x84a33c][id]
  if (id === 0 || id === 2) {
    for (let k = 0; k < 2; k++) {
      round(0, 0.067, 0.053 - k * 0.106, 0.278, 0.066, 0.107, c)
      for (let j = -2; j <= 2; j++)
        round(j * 0.04, 0.098, 0.053 - k * 0.106, 0.011, 0.008, 0.07, oak, 0, -0.3)
    }
  } else if (id === 3) {
    for (let j = 0; j < 5; j++)
      round(0.086 * sin(j * 1.257), 0.09, 0.086 * cos(j * 1.257), 0.102, 0.11, 0.102, c)
  } else round(0, 0.092, 0, 0.303, 0.119, 0.296, c)
  for (let j = 0; j < 15; j++) {
    const a = j * 2.4,
      r = 0.038 + (0.099 * (j % 5)) / 5
    round(
      sin(a) * r,
      id === 0 || id === 2 ? 0.099 - 0.12 * r : 0.147 - (0.033 * r) / 0.13,
      cos(a) * r,
      0.026,
      0.019,
      0.022,
      [0x44682f, 0xbd3623, 0xf2dfaf][j % 3],
    )
  }
  for (const s of [-1, 1])
    round(
      s * 0.047,
      id === 0 || id === 2 ? 0.1 : 0.155,
      0,
      0.09,
      0.016,
      0.036,
      0x548c2a,
      0,
      s * 0.3,
      s * 0.41,
    )
  flush()
  return g
}
const tableX = (i) => (i - 1) * 3.36
const floor = 0.62
export function terrace(canvas, orders, reduce) {
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: false })
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(46, 1, 0.035, 1100)
  const sky = horizon(scene, 1)
  const { box, round, pole, part, shine, flush } = parts(scene)
  let seed = 772
  const rnd = () => ((seed = Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const light = (x, y, z, power, dist) => {
    const l = new T.PointLight(0xffac5c, power, dist)
    l.position.set(x, y, z)
    scene.add(l)
  }
  for (let a = 0; a < 56; a++) {
    const x = -6.3 + a * 0.229
    box(x, 0.52, 1.62, 0.225, 0.193, 12.44, [0x94573f, 0xa86945, 0x8f5136, 0xb7764d][a % 4])
    for (let i = 0; i < 5; i++) box(x, 0.618, 5 * rnd() - 3, 0.004, 0.002, rnd() * 2 + 0.24, oak)
  }
  // Sea rail, masts and varnished pergola
  for (let i = -8; i <= 8; i++) pole(i * 0.787, 1.067, -4.4, 0.042, 0.966, brass)
  for (let i = 0; i < 4; i++)
    box(0, 0.78 + i * 0.249, -4.4, 12.66, i === 3 ? 0.087 : 0.019, 0.076, i === 3 ? oak : brass)
  for (const x of [-5.69, 5.69]) {
    for (const z of [-3.8, 2.54, 7.24]) {
      box(x, 2.52, z, 0.2, 3.86, 0.2, oak)
      for (let i = 0; i < 58; i++) {
        const y = rnd() * 3.5 + 0.78
        round(
          x + 0.35 * sin(i),
          y,
          z + 0.21 * cos(i * 2),
          0.33,
          0.18,
          0.27,
          [0x23603f, 0xb72557, 0x508c47, 0xed6692][i % 4],
        )
      }
    }
    box(x, 4.35, 1.76, 0.245, 0.224, 11.84, oak)
    box(x, 1.6, 1.71, 0.1, 0.077, 11.8, oak)
    for (let i = 0; i < 22; i++) pole(x, 1.1, i * 0.53 - 3.8, 0.04, 0.99, brass)
  }
  for (let i = 0; i < 13; i++) box(0, 4.5, 7.38 - i * 0.935, 11.7, 0.16, 0.13, teak)
  for (let i = 0; i < 195; i++) {
    const x = rnd() * 11.3 - 5.65
    round(
      x,
      4.37 - rnd() * 0.36,
      -3.8 + rnd() * 0.4,
      0.26,
      0.22,
      0.37,
      [0x345936, 0xb51655, 0xea558d, 0x497846][i % 4],
    )
  }
  for (let n = 0; n < 2; n++)
    for (let i = -13; i <= 13; i++) {
      const x = i * 0.424,
        z = n ? -0.41 : -3.73,
        y = 3.47 + 0.79 * (x / 5.54) ** 2 + n * 0.14
      box(x, y, z, 0.443, 0.016, 0.016, ink, 0, 0, 0.052 * x)
      pole(x, y - 0.053, z, 0.035, 0.104, ink)
      shine(x, y - 0.141, z, 0.087, 0.12, 0.086)
    }
  // Sailboats anchored beyond the quay
  for (let k = 0; k < 8; k++) {
    const x = (k % 2 ? -1 : 1) * (6 + rnd() * 33),
      z = -21 - k * 6
    round(x, 0.28, z, 5, 0.8, 1.46, ivory)
    pole(x, 3.59, z, 0.067, 6.54, teak)
    const geo = new T.BufferGeometry()
    geo.setAttribute(
      'position',
      new T.Float32BufferAttribute(
        [x, 0.95, z, x, 6.75, z, x + 2.13, 0.95, z, x - 0.2, 0.95, z, x - 0.2, 5.87, z, x - 1.82, 1.2, z],
        3,
      ),
    )
    scene.add(
      new T.Mesh(geo, new T.MeshBasicMaterial({ color: k % 3 ? 0xffdfa4 : 0xd86a47, side: T.DoubleSide })),
    )
  }
  for (let i = 0; i < 3; i++) {
    const x = tableX(i)
    pole(x, 0.7, -0.89, 2.28, 0.043, 0x49372c)
    pole(x, 0.73, -0.89, 2.205, 0.025, i % 2 ? 0x82523b : 0x645749)
    pole(x, 1.025, -0.89, 0.13, 0.72, brass)
    pole(x, 0.785, -0.89, 0.56, 0.09, oak)
    pole(x, 1.39, -0.89, 1.74, 0.09, teak)
    pole(x, 1.445, -0.89, 1.71, 0.035, ivory)
    for (const s of [-1, 1]) {
      const z = -0.89 + s * 1.09
      for (const a of [-1, 1])
        for (const b of [-1, 1]) pole(x + a * 0.248, 0.887, z + b * 0.23, 0.064, 0.492, oak)
      box(x, 1.087, z, 0.62, 0.119, 0.66, sage)
      for (let a = -3; a <= 3; a++) pole(x + a * 0.09, 1.387, z + s * 0.33, 0.057, 0.613, teak)
      box(x, 1.697, z + s * 0.33, 0.68, 0.09, 0.092, oak)
      pole(x, 1.47, -0.89 + s * 0.48, 0.57, 0.012, 0xc69761)
      pole(x, 1.483, -0.89 + s * 0.48, 0.457, 0.012, ink)
      for (const u of [-1, 1]) box(x + 0.307 * u, 1.49, -0.89 + s * 0.49, 0.024, 0.016, 0.314, brass)
      pole(x + 0.37 * s, 1.563, -0.89 + s * 0.22, 0.018, 0.17, brass)
      round(x + 0.37 * s, 1.7, -0.89 + s * 0.22, 0.125, 0.175, 0.126, 0x984325)
    }
    pole(x - 0.51, 1.627, -0.865, 0.047, 0.312, brass)
    pole(x - 0.51, 1.49, -0.865, 0.162, 0.042, brass)
    part('cone', 0xf5b659, x - 0.51, 1.91, -0.865, 0.338, 0.276, 0.338)
    shine(x - 0.51, 1.792, -0.865, 0.208, 0.058, 0.208)
    pole(x, 1.53, -0.89, 0.136, 0.157, 0x528977)
    for (let j = 0; j < 9; j++) {
      const a = j * 2.4
      round(
        x + 0.075 * sin(a),
        1.717 + 0.04 * sin(a * 3),
        -0.89 + 0.075 * cos(a),
        0.097,
        0.12,
        0.102,
        j % 2 ? 0xed7650 : 0xf9d5aa,
      )
    }
    light(x - 0.47, 1.93, -0.81, 2.8, 2.36)
  }
  // Open kitchen. Two preparation stations, tiled backsplash, copper pans and a pass.
  box(0, 2.55, 7.53, 12.2, 3.94, 0.24, ink)
  for (let i = -13; i <= 13; i++)
    for (let j = 0; j < 8; j++)
      box(
        i * 0.41,
        1.39 + j * 0.33,
        7.373,
        0.403,
        0.323,
        0.032,
        [0x1a5056, 0x143f4b, 0x1b4d50][(i + 15 + j) % 3],
      )
  box(0, 3.07, 7.18, 10.65, 0.102, 0.399, oak)
  shine(0, 3.008, 7.068, 10.5, 0.043, 0.047)
  for (let i = -9; i <= 9; i++) {
    const x = i * 0.51
    pole(x, 3.34, 7.14, 0.143, 0.439, [0x4e653c, 0x713a31, 0x25443e][(i + 9) % 3])
    pole(x, 3.63, 7.14, 0.067, 0.138, brass)
    pole(x, 3.32, 7.14, 0.149, 0.148, ivory)
  }
  for (const x of [-1.67, 1.67]) {
    box(x, 1.087, 5.02, 3.06, 0.97, 1.15, 0x3d312e)
    box(x, 1.574, 5.02, 3.19, 0.127, 1.22, 0xb8a895)
    for (let j = -12; j <= 12; j++) box(x + j * 0.12, 1.076, 4.41, 0.075, 0.82, 0.044, oak)
    shine(x, 1.47, 4.41, 3.11, 0.032, 0.036)
    for (const u of [-1, 1]) {
      const dx = x + u * 0.79
      pole(dx, 3.97, 5, 0.034, 1.08, brass)
      part('cone', 0xbb7040, dx, 3.373, 5, 0.683, 0.43, 0.683)
      shine(dx, 3.161, 5, 0.407, 0.064, 0.407)
      pole(dx, 1.704, 5, 0.55, 0.11, x > 0 ? ink : teak)
      if (x > 0) box(dx + 0.36, 1.745, 5, 0.39, 0.047, 0.074, oak)
      for (let j = 0; j < 14; j++)
        round(
          dx + 0.174 * sin(j),
          1.79,
          5 + 0.182 * cos(j * 3),
          0.083,
          0.085,
          0.092,
          [0xde6726, 0x4d7f2d, 0xb42c18][j % 3],
        )
    }
    light(x, 2.72, 5, 5.2, 3.44)
  }
  flush()
  let people = []
  const cast = guests(scene, (i) => people[i])
  const dishes = orders.map((q) => {
    const p = plate(q.dish)
    scene.add(p)
    return p
  })
  const hats = new T.Group(),
    kit = parts(hats)
  for (const x of [-1.67, 1.67]) {
    kit.pole(x, 2.372, 6.06, 0.257, 0.173, ivory)
    for (let j = 0; j < 7; j++)
      kit.round(x + 0.079 * sin(j), 2.498, 6.06 + 0.08 * cos(j), 0.191, 0.158, 0.189, ivory)
  }
  kit.flush()
  scene.add(hats)
  let t = 0,
    w = 0,
    h = 0
  const eye = new T.Vector3(),
    look = new T.Vector3(),
    aim = new T.Vector3()
  // The close-up uses the same plate geometry as the table service.
  const board = new T.Scene(),
    overhead = new T.PerspectiveCamera(45, 1, 0.01, 5)
  const lamp = new T.DirectionalLight(0xffe3b6, 2.6)
  lamp.position.set(-1, 2, 1)
  board.add(lamp, new T.HemisphereLight(0xfff8ec, 0xffbf86, 1.75))
  const wood = parts(board)
  for (let j = -14; j <= 14; j++) wood.box(0.091 * j, -0.016, 0, 0.09, 0.03, 4, j % 2 ? 0x553428 : 0x613c31)
  wood.pole(0, 0.001, 0, 0.53, 0.008, ink)
  wood.pole(0, 0.005, 0, 0.468, 0.01, brass)
  wood.pole(0, 0.011, 0, 0.453, 0.007, sage)
  wood.flush()
  const marker = () =>
    new T.Mesh(new T.SphereGeometry(0.012, 20, 12), new T.MeshStandardMaterial({ color: 0xb02c10 }))
  const dots = [marker(), marker(), marker()],
    bead = marker()
  board.add(bead)
  const arc = new T.Mesh(
    new T.RingGeometry(0.216, 0.248, 36, 1, 0, (tau * 9) / 72),
    new T.MeshBasicMaterial({ color: 0xffcd50, side: T.DoubleSide }),
  )
  arc.rotation.set(-PI / 2, 0, 0, 'YXZ')
  board.add(arc)
  const ring = new T.Mesh(new T.RingGeometry(0.228, 0.232, 96), new T.MeshBasicMaterial({ color: 0xffedd4 }))
  ring.rotation.x = -PI / 2
  board.add(ring)
  ring.position.y = 0.019
  arc.position.y = 0.021
  let focus,
    focusIndex = -1
  function garnish(r, n) {
    const ix = r.signature >= 0 ? r.signature : eligible(r)
    if (ix !== focusIndex) {
      if (focus) board.remove(focus)
      focusIndex = ix
      focus = plate(r.orders[ix].dish)
      board.add(focus)
    }
    const a = (n * tau) / 72,
      j = r.dots.length
    bead.visible = arc.visible = j < 3
    if (j < 3) {
      arc.rotation.y = (-(target(j) + 4.5) * tau) / 72
      bead.scale.setScalar(hit(j, n) ? 1.6 : 1.32)
      bead.material.color.setHex(hit(j, n) ? 0x16ce85 : 0xff411e)
      bead.position.set(0.231 * cos(a), 0.037, 0.231 * sin(a))
    }
    overhead.aspect = w / h
    overhead.updateProjectionMatrix()
    overhead.position.set(0, 0.84 / Math.min(1, w / h), 0.08)
    overhead.lookAt(0, 0, 0)
    gl.render(board, overhead)
  }
  let first = true,
    lastView = ''
  function frame(dt, r, view, delivery, pan, decoration) {
    const W = canvas.clientWidth,
      H = canvas.clientHeight
    if (!W || !H) return
    if (W !== w || H !== h) {
      w = W
      h = H
      gl.setPixelRatio(Math.min(devicePixelRatio, 1.65, Math.sqrt(920000 / (w * h))))
      gl.setSize(w, h, false)
      cam.aspect = w / h
      cam.fov = w / h > 1.52 ? 44 : 54
      cam.updateProjectionMatrix()
    }
    if (!reduce) t += dt
    for (let j = 0; j < 3; j++) {
      const dot = dots[j]
      dot.visible = j < r.dots.length
      if (!dot.visible) continue
      const a = (tau * r.dots[j]) / 72
      dot.scale.set(1, 0.45, 1)
      dot.position.set(0.179 * cos(a), 0.051, 0.179 * sin(a))
      if (decoration === null && dot.parent !== dishes[r.signature]) dishes[r.signature].add(dot)
    }
    if (decoration !== null) {
      if (r.dots.length && focusIndex === r.signature)
        for (const dot of dots) if (dot.parent !== focus) focus.add(dot)
      first = true
      return garnish(r, decoration)
    }
    const wave = reduce ? 0 : 0.24 * sin(t * 0.28)
    let a = 0,
      b = 3.2
    people = r.orders.map((q, i) => ({
      ...visitor(q.id, tableX(i), -1.98, 0.08 * sin(t + i), false, false),
      seated: true,
      height: 0.27,
    }))
    for (const x of [-1.67, 1.67])
      people.push({
        x,
        z: 6.06,
        yaw: PI + 0.08 * cos(t),
        identity: x < 0 ? 3 : 0,
        staff: true,
        height: floor,
        uniform: ivory,
        serve: true,
      })
    if (delivery) {
      const dx = tableX(delivery.i),
        v = Math.min(1, delivery.t / 3.3)
      a = dx - 0.93
      b = 3.69 - v * 4.46
      eye.set(dx + 1.17 + pan, 2.34, 5.67 - v * 2.58)
      aim.set(dx - 0.71, 1.55, b - 0.21)
    } else if (view === 'kitchen') {
      eye.set(0.01 + pan + wave, 2.51, Math.min(1.38, 6.06 - 4.6 / Math.min(1, w / h)))
      aim.set(0, 2.03, 5.45)
    } else if (view === 'wide') {
      eye.set(3.6 + pan + wave, 3.46, 4.04)
      aim.set(-0.8, 1.66, -1.27)
    } else {
      const dx = tableX(Number(view))
      eye.set(dx + 1.53 + wave + pan, 2.28, 2.43)
      aim.set(dx, 1.82, -1.47)
    }
    if (!delivery) {
      a = 4.32 * cos(t * 0.36)
      b = 1.87
    }
    const yaw = delivery ? PI - 0.47 : sin(t * 0.36) > 0 ? -PI / 2 : PI / 2
    people.push({
      x: a,
      z: b,
      yaw,
      identity: 2,
      staff: true,
      height: floor,
      moving: !reduce && (!delivery || delivery.t < 3.3),
      serve: !!delivery,
      uniform: 0x155050,
    })
    dishes.forEach((plate, i) => {
      const q = r.orders[i]
      plate.visible = q.ready != null
      if (delivery?.i === i) {
        const u = Math.min(1, Math.max(0, (delivery.t - 3.3) / 0.65))
        plate.position.set(a + 0.18 + u * 0.75, 1.78 - 0.28 * u, b - 0.36 - 0.24 * u)
      } else if (q.served) plate.position.set(tableX(i), 1.496, -1.37)
      else plate.position.set((q.station ? -1.67 : 1.67) + (i - 1) * 0.55, 1.65, 4.65)
    })
    const cut = delivery ? 'delivery' : view
    if (cut !== lastView && (lastView === 'kitchen' || cut === 'delivery' || cut === 'kitchen')) first = true
    lastView = cut
    const k = first || reduce ? 1 : 1 - Math.exp(-dt * 4.3)
    first = false
    cam.position.lerp(eye, k)
    look.lerp(aim, k)
    cam.lookAt(look)
    cast(t, people.length, cam)
    sky.update({ x: 354, z: 408, yaw: 0, speed: 0 }, t)
    gl.render(scene, cam)
  }
  return {
    frame,
    dispose() {
      sky.dispose()
      for (const tree of [scene, board])
        tree.traverse((o) => {
          if (o.isInstancedMesh) o.dispose()
          o.geometry?.dispose()
          o.material?.dispose()
        })
      gl.dispose()
      gl.forceContextLoss()
    },
  }
}
