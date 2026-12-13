import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { subject, size } from './reef.js'
const { sin, cos, PI } = Math
const tau = PI * 2
// Local nose is +X. Each moving fin or wing is a separate articulated assembly.
export function animal(id) {
  const root = new T.Group(),
    pieces = new Map(),
    motion = []
  const jade = 0x4c8c68,
    ivory = 0xffecc0,
    ink = 0x0a1929,
    amber = 0xffac36
  const group = (x, y, z, action) => {
    const g = new T.Group()
    g.position.set(x, y, z)
    root.add(g)
    motion.push((t) => action(g, t))
    return g
  }
  function part(g, geo, c, x, y, z, w, h, d, r = 0, a = 0, b = 0) {
    const v = geo.attributes.position,
      colors = [],
      col = new T.Color()
    for (let i = 0; i < v.count; i++) {
      const X = v.getX(i),
        Y = v.getY(i),
        Z = v.getZ(i)
      col.set(typeof c === 'function' ? c(X, Y, Z) : c)
      colors.push(col.r, col.g, col.b)
    }
    geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    geo.scale(w, h, d)
    geo.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(a, b, r)))
    geo.translate(x, y, z)
    if (!pieces.has(g)) pieces.set(g, [])
    geo.deleteAttribute('uv')
    pieces.get(g).push(geo.index ? geo.toNonIndexed() : geo)
  }
  const oval = (g, c, x, y, z, w, h, d, r = 0, a = 0, b = 0) =>
    part(
      g,
      new T.SphereGeometry(1, typeof c === 'function' ? 52 : 16, typeof c === 'function' ? 30 : 10),
      c,
      x,
      y,
      z,
      w,
      h,
      d,
      r,
      a,
      b,
    )
  function ribbon(g, c, points) {
    const v = []
    for (let j = 1; j < points.length - 1; j++) v.push(...points[0], ...points[j], ...points[j + 1])
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(v, 3))
    geo.computeVertexNormals()
    part(g, geo, c, 0, 0, 0, 1, 1, 1)
  }
  function line(g, c, points, width) {
    const path = new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v)))
    part(g, new T.TubeGeometry(path, points.length * 3, width, 6, false), c, 0, 0, 0, 1, 1, 1)
  }
  function eyes(x, y, z, r) {
    for (const a of [-1, 1]) {
      oval(root, 0xfecf79, x, y, z * a, r * 1.23, r * 1.14, r * 0.45)
      oval(root, ink, x + 0.005, y, (z + r * 0.29) * a, r, r, r * 0.48)
      oval(root, 0xffffff, x + r * 0.34, y + r * 0.42, (z + r * 0.7) * a, r * 0.27, r * 0.27, r * 0.11)
    }
  }
  function fin(x, y, z, w, h, d, angle, c, rate = 3) {
    for (const a of [-1, 1]) {
      const g = group(x, y, z * a, (o, t) => {
        o.rotation.x = a * (0.16 + 0.54 * sin(t * rate))
        o.rotation.y = a * 0.13 * cos(t * rate)
      })
      oval(g, c, angle * d * 0.51, -0.06, d * a * 0.65, w, h, d * 0.72, 0, 0, angle * a)
    }
  }
  if (id === 0) {
    oval(root, ivory, 0, -0.09, 0, 0.74, 0.225, 0.56)
    oval(root, 0xe9b565, -0.055, 0.015, 0, 0.808, 0.166, 0.616)
    oval(root, (x, y, z) => (y < -0.24 ? 0x6c452a : 0x854826), -0.05, 0.066, 0, 0.805, 0.375, 0.611)
    for (let i = -2; i <= 2; i++)
      for (let j = -1; j <= 1; j++) {
        const x = i * 0.274,
          z = j * 0.308,
          dy = Math.sqrt(1 - (x * x) / 0.65 - (z * z) / 0.38)
        if (dy < 0.35) continue
        oval(
          root,
          (x, y, z) =>
            Math.hypot(x, z) > 0.86 ? 0xeab469 : Math.sin(14 * x + 3 * z) > 0 ? 0x95552b : 0xb97936,
          x - 0.05,
          0.07 + 0.368 * dy,
          z,
          0.167,
          0.048,
          0.193,
          -0.56 * x,
          0.94 * z,
        )
      }
    oval(root, jade, 0.682, 0.015, 0, 0.31, 0.149, 0.174)
    oval(root, ivory, 0.971, 0.046, 0, 0.248, 0.161, 0.208)
    oval(root, jade, 0.96, 0.094, 0, 0.246, 0.147, 0.21)
    for (let k = 0; k < 6; k++)
      for (const a of [-1, 1])
        oval(root, 0x275549, 0.83 + k * 0.048, 0.167 + sin(k) * 0.031, 0.139 * a, 0.021, 0.017, 0.026)
    eyes(1.044, 0.12, 0.18, 0.044)
    line(
      root,
      0x583622,
      [
        [1.068, 0.032, 0.158],
        [1.18, 0.021, 0.09],
        [1.22, 0.025, 0],
        [1.18, 0.021, -0.09],
        [1.068, 0.032, -0.158],
      ],
      0.007,
    )
    fin(0.43, -0.055, 0.37, 0.183, 0.061, 0.79, 0.44, jade, 2.2)
    fin(-0.54, -0.1, 0.28, 0.13, 0.065, 0.39, -0.68, jade, 2.2)
  } else if (id === 1 || id === 5) {
    const tall = id === 1 ? 0.504 : 0.322,
      wide = id === 1 ? 0.13 : 0.27
    const skin =
      id === 1
        ? (x, y) =>
            (x > 0.51 && x < 0.68) || Math.abs(x + 0.14 + y * 0.16) < 0.134 || x < -0.58
              ? 0x182c48
              : x > 0.768 || x < -0.38
                ? ivory
                : 0xffb222
        : (x, y, z) => (sin(18 * x + sin(15 * y)) > 0.67 ? 0xeb985c : y < -0.46 ? 0xfad398 : 0xa85338)
    oval(root, skin, 0.07, 0, 0, 0.76, tall, wide)
    const g = group(-0.52, 0, 0, (o, t) => {
      o.rotation.y = 0.55 * sin(t * 4.4)
    })
    oval(g, id === 1 ? amber : 0x873d34, -0.15, 0, 0, 0.231, 0.13, 0.077)
    ribbon(g, id === 1 ? amber : 0xc16148, [
      [0, 0, 0],
      [-0.5, 0.31, 0],
      [-0.43, 0, 0],
      [-0.5, -0.31, 0],
    ])
    ribbon(root, id === 1 ? amber : 0xb35743, [
      [0.41, tall * 0.72, 0],
      [-0.45, tall + 0.144, 0],
      [-0.71, tall * 0.54, 0],
      [-0.47, 0, 0],
    ])
    if (id === 1)
      line(
        root,
        ivory,
        [
          [0.104, 0.446, 0],
          [-0.14, 0.682, 0],
          [-0.74, 0.77, 0],
          [-1, 0.7, 0],
        ],
        0.02,
      )
    eyes(0.55, 0.075, wide * 0.746, 0.064)
    oval(root, ivory, 0.799, -0.066, 0, 0.064, 0.024, 0.048)
    fin(0.16, -0.043, wide, 0.082, 0.027, 0.32, -0.95, id === 1 ? ivory : 0xe09065, 5)
  } else if (id === 2) {
    oval(root, 0x32618b, 0, 0, 0, 0.76, 0.15, 0.415)
    for (const a of [-1, 1]) {
      const g = group(0, 0, 0, (o, t) => {
        o.rotation.x = a * (0.03 + 0.403 * sin(2.28 * t))
      })
      ribbon(g, 0x376a98, [
        [0.73, 0, 0],
        [0.36, 0.041, 0.81 * a],
        [-0.37, 0.09, 1.62 * a],
        [-0.32, 0.016, 0.83 * a],
        [-0.69, 0, 0.19 * a],
        [-0.73, 0, 0],
      ])
      for (let i = 0; i < 30; i++) {
        const z = 0.24 + (i % 6) * 0.18,
          x = 0.41 - (i % 6) * 0.132 - Math.floor(i / 6) * (0.19 - (i % 6) * 0.029)
        oval(g, 0x9cdeff, x, 0.075, z * a, 0.029, 0.015, 0.031)
      }
      oval(root, 0x5d85a5, 0.65, 0, 0.25 * a, 0.195, 0.093, 0.062)
    }
    eyes(0.52, 0.106, 0.244, 0.037)
    line(
      root,
      ink,
      [
        [-0.55, 0, 0],
        [-1, 0.09, 0],
        [-1.5, 0.02, 0.18],
        [-1.99, 0.2, 0.41],
      ],
      0.021,
    )
  } else if (id === 3) {
    oval(root, (x, y) => (y < -0.33 ? 0xffebca : 0x847c70), -0.15, 0, 0, 0.92, 0.36, 0.37, -0.08)
    oval(root, 0x998e7c, 0.649, 0.142, 0, 0.384, 0.319, 0.325, 0.32)
    eyes(0.827, 0.23, 0.278, 0.064)
    for (const a of [-1, 1]) {
      oval(root, ivory, 0.946, 0.089, 0.108 * a, 0.173, 0.125, 0.14)
      for (let j = 0; j < 4; j++)
        line(
          root,
          ivory,
          [
            [1.04, 0.07, 0.105 * a],
            [1.071, 0.078 - j * 0.019, 0.23 * a],
            [1, 0.04 - j * 0.036, 0.43 * a],
          ],
          0.004,
        )
    }
    oval(root, ink, 1.073, 0.167, 0, 0.053, 0.052, 0.074)
    fin(0.17, -0.134, 0.224, 0.111, 0.044, 0.39, -0.94, 0x605349, 2.2)
    fin(-0.948, -0.032, 0.02, 0.104, 0.065, 0.38, -1.07, 0x544d46, 3.1)
  } else if (id === 4 || id === 7) {
    const color = id === 4 ? 0xc04b35 : 0x7569ec
    oval(
      root,
      (x, y) => (sin(x * 29 + y * 11) > 0.683 ? (id === 4 ? 0xf89963 : 0x54ffe0) : color),
      id === 4 ? -0.046 : -0.287,
      0.265,
      0,
      id === 4 ? 0.42 : 0.669,
      0.446,
      0.396,
    )
    oval(root, color, 0.173, 0.012, 0, 0.381, 0.279, 0.393)
    eyes(0.361, 0.087, 0.333, 0.091)
    for (let i = 0; i < 8; i++) {
      const a = (tau * i) / 8
      const g = group(0.143, -0.044, 0, (o, t) => {
        o.rotation.z = 0.19 * sin(2.4 * t + i * 2)
        o.rotation.x = 0.103 * cos(t * 2 + i)
      })
      const path = []
      for (let j = 0; j <= 10; j++) {
        const d = j / 10,
          r = 0.193 + 0.671 * d
        const x = id === 4 ? cos(a + d * 0.7) * r : r,
          y = -0.54 * sin(d * 2.7) + 0.105 * sin(i + d * 7.3),
          z = sin(a + d * 0.7) * r * (id === 4 ? 1 : 0.62)
        path.push([x, y, z])
        if (j % 2) oval(g, ivory, x, y - 0.064, z, 0.036, 0.028, 0.036)
      }
      line(g, color, path, 0.069)
    }
  } else if (id === 6 || id === 8) {
    const c = id === 6 ? 0xff89cf : 0x50ffe7
    const g = group(0, 0, 0, (o, t) => {
      const a = sin(t * 2.52)
      o.scale.set(1 + a * 0.073, 1 - a * 0.106, 1 + a * 0.073)
    })
    const dome = new T.SphereGeometry(1, 44, 22, 0, tau, 0, 1.68)
    part(
      g,
      dome,
      (x, y, z) => (cos(Math.atan2(x, z) * 12) > 0.75 ? 0xfff6e5 : y < 0.05 ? 0xffe0f7 : c),
      0,
      0.027,
      0,
      0.55,
      id === 6 ? 0.482 : 0.86,
      0.55,
    )
    for (let i = 0; i < 14; i++) {
      const a = (tau * i) / 14
      const h = group(0.377 * cos(a), 0.056, 0.377 * sin(a), (o, t) => {
        o.rotation.z = 0.183 * sin(t * 2.56 + i * 0.58)
        o.rotation.x = 0.1 * cos(t * 2.05 + i)
      })
      line(
        h,
        i % 3 ? c : 0xfff1fa,
        Array.from({ length: 9 }, (_, k) => [
          0.054 * sin(a + k),
          -k * (0.095 + 0.034 * cos(i)),
          0.047 * sin(a + k * 1.5),
        ]),
        i % 3 ? 0.012 : 0.034,
      )
    }
  } else {
    oval(root, (x, y) => (y < -0.31 ? 0xc1deed : 0x244765), 0.04, 0, 0, 0.78, 0.229, 0.246)
    oval(root, 0x315574, 0.51, 0.021, 0, 0.44, 0.17, 0.216)
    for (let j = 0; j < 7; j++)
      line(
        root,
        0x7b9db4,
        [
          [0.19, -0.129, 0.18 - j * 0.059],
          [0.54, -0.174, 0.153 - j * 0.052],
          [0.899, -0.075, 0.067 - j * 0.022],
        ],
        0.006,
      )
    eyes(0.45, 0.019, 0.225, 0.021)
    fin(0.201, -0.083, 0.134, 0.094, 0.034, 0.681, -0.82, 0x9ebbcf, 1.21)
    const g = group(-0.512, 0, 0, (o, t) => {
      o.rotation.z = 0.28 * sin(t * 1.611)
    })
    oval(g, 0x274863, -0.275, 0.04, 0, 0.388, 0.115, 0.146, -0.126)
    for (const a of [-1, 1])
      ribbon(g, 0x2a527b, [
        [-0.43, 0.054, 0],
        [-0.75, 0.071, 0.534 * a],
        [-0.698, 0.093, 0.155 * a],
        [-0.638, 0.07, 0],
      ])
  }
  for (const [node, gs] of pieces) {
    const geo = mergeGeometries(gs)
    const mesh = new T.Mesh(
      geo,
      new T.MeshLambertMaterial({
        vertexColors: true,
        side: T.DoubleSide,
        emissive: id === 6 ? 0x572345 : id === 8 ? 0x106054 : 0x090909,
      }),
    )
    node.add(mesh)
    for (const g of gs) g.dispose()
  }
  root.scale.setScalar(id === 9 ? size[id] : 1)
  return {
    root,
    update(t) {
      const a = subject(id, t)
      root.position.set(a.x, a.y, a.z)
      root.rotation.set(0.118 * sin(t * 1.47), a.yaw, 0.099 * cos(t * 1.564))
      motion.forEach((fn) => fn(t))
    },
  }
}
