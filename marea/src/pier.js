import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import * as T from 'three'
import { batch, horizon } from './bay.js'
import { rand } from './engine.js'
const { sin, cos, PI } = Math,
  tau = 2 * PI
const ivory = 0xfff3e2,
  gold = 0xdba253,
  navy = 0x10263c,
  wood = 0x895038
function primitive(parent, geometry, color, x, y, z, rx = 0, ry = 0, rz = 0) {
  const m = new T.Mesh(geometry, new T.MeshStandardMaterial({ color, roughness: 0.63 }))
  m.position.set(x, y, z)
  m.rotation.set(rx, ry, rz)
  parent.add(m)
  return m
}
function pedestal(parent, x, y, z, top, bottom, h, c) {
  return primitive(parent, new T.CylinderGeometry(top, bottom, h, 32), c, x, y, z)
}
function sculpture(parent, x, y, z, profile, c) {
  return primitive(
    parent,
    new T.LatheGeometry(
      profile.map((v) => new T.Vector2(...v)),
      32,
    ),
    c,
    x,
    y,
    z,
  )
}
function bar(parent, a, b, r, c) {
  const start = new T.Vector3(...a),
    end = new T.Vector3(...b),
    dir = end.clone().sub(start)
  const m = pedestal(parent, ...start.addScaledVector(dir, 0.5).toArray(), r, r, dir.length(), c)
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize())
  return m
}
function orb(parent, x, y, z, w, h, d, c) {
  const m = primitive(parent, new T.SphereGeometry(1, 14, 10), c, x, y, z)
  m.scale.set(w, h, d)
  return m
}
// Bake rigid clothing and facial features into one draw per person.
function bake(group) {
  const parts = []
  for (const m of [...group.children]) {
    if (m.material.transparent) continue
    m.updateMatrix()
    const g = m.geometry.applyMatrix4(m.matrix)
    const colors = new T.BufferAttribute(new Float32Array(3 * g.attributes.position.count), 3)
    const { r, g: green, b } = m.material.color
    for (let j = 0; j < colors.count; j++) colors.setXYZ(j, r, green, b)
    g.setAttribute('color', colors)
    parts.push(g)
    group.remove(m)
    m.material.dispose()
  }
  group.add(
    new T.Mesh(mergeGeometries(parts), new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.63 })),
  )
  for (const g of parts) g.dispose()
}
function person(parent, dress, coat, skin, hair, dance) {
  const g = new T.Group()
  parent.add(g)
  const dark = 0x272331
  if (dress) {
    const gown = sculpture(
      g,
      0,
      0,
      0,
      [
        [0, 0.02],
        [0.56, 0.025],
        [0.51, 0.1],
        [0.34, 0.54],
        [0.201, 0.93],
        [0.145, 1.12],
        [0.205, 1.34],
        [0.181, 1.395],
        [0, 1.41],
      ],
      coat,
    )
    gown.scale.z = 0.85
    for (let i = 0; i < 12; i++) {
      const a = (i * tau) / 12
      const fold = orb(g, 0.316 * sin(a), 0.431, 0.28 * cos(a), 0.059, 0.437, 0.05, coat)
      fold.rotation.set(-0.308 * cos(a), 0, 0.333 * sin(a))
    }
    pedestal(g, 0, 1.097, 0, 0.157, 0.159, 0.039, gold)
  } else {
    for (const side of [-1, 1]) {
      pedestal(g, side * 0.103, 0.53, 0, 0.089, 0.072, 0.901, coat)
      orb(g, side * 0.103, 0.086, 0.059, 0.087, 0.072, 0.164, dark)
    }
    const jacket = pedestal(g, 0, 1.142, 0, 0.247, 0.206, 0.608, coat)
    jacket.scale.z = 0.61
    primitive(g, new T.ConeGeometry(0.112, 0.383, 3), ivory, 0, 1.276, 0.128, PI, 0, 0).scale.z = 0.18
    for (const side of [-1, 1]) orb(g, side * 0.032, 1.402, 0.157, 0.046, 0.029, 0.019, dark)
  }
  pedestal(g, 0, 1.464, 0, 0.073, 0.074, 0.157, skin)
  orb(g, 0, 1.656, 0, 0.14, 0.193, 0.154, skin)
  orb(g, 0, 1.733, -0.025, 0.155, 0.145, 0.166, hair)
  orb(g, 0, 1.625, 0.145, 0.025, 0.033, 0.026, skin)
  for (const side of [-1, 1]) {
    orb(g, side * 0.055, 1.666, 0.144, 0.012, 0.014, 0.009, dark)
    orb(g, side * 0.137, 1.627, 0, 0.022, 0.036, 0.024, skin)
  }
  if (dress) {
    orb(g, 0, 1.689, -0.168, 0.119, 0.108, 0.108, hair)
    for (let k = -3; k <= 3; k++) orb(g, 0.04 * k, 1.848 - k * k * 0.006, -0.04, 0.027, 0.027, 0.027, ivory)
    if (dance) {
      const veil = primitive(g, new T.PlaneGeometry(0.61, 1.29, 10, 9), ivory, 0, 1.135, -0.43, 0.415)
      veil.material.transparent = true
      veil.material.opacity = 0.49
      veil.material.side = T.DoubleSide
      const p = veil.geometry.attributes.position
      for (let i = 0; i < p.count; i++) {
        p.setX(i, p.getX(i) * (1 - 0.94 * p.getY(i)))
        p.setZ(i, 0.035 * sin(33 * p.getX(i)))
      }
    }
  }
  for (const side of [-1, 1]) {
    const shirt = dress ? skin : coat
    const a = [side * 0.215, 1.362, 0],
      b = [side * 0.285, dance ? 1.19 : 1.07, dance ? 0.241 : 0.04],
      c = [side * 0.254, dance ? 1.37 : 0.828, dance ? 0.472 : 0.207]
    orb(g, ...a, 0.084, 0.087, 0.087, shirt)
    bar(g, a, b, 0.067, shirt)
    orb(g, ...b, 0.063, 0.074, 0.066, shirt)
    bar(g, b, c, 0.055, shirt)
    orb(g, ...c, 0.054, 0.055, 0.069, skin)
  }
  bake(g)
  return g
}
function lanterns(scene, coords) {
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(coords, 3))
  const lights = new T.Points(
    geometry,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(460./max(1.,-v.z),4.,116.);}`,
      fragmentShader: `void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),4.);gl_FragColor=vec4(1.,.64,.25,a*.68);}`,
    }),
  )
  scene.add(lights)
}
function setDress(scene, id, plan) {
  const { part: P, flush } = batch(scene),
    lights = []
  let seed = 15
  const R = () => rand(++seed, 376)
  const flowers = [
    [0x3388ab, 0x84b6e3, ivory],
    [0xffb2a5, 0xffe1c5, ivory],
    [0xff913f, 0xffc250, 0xffcf8d],
  ][plan[2]]
  function bulb(x, y, z, r = 0.081) {
    P('light', 0xffefa5, x, y, z, r, r * 1.29, r)
    lights.push(x, y, z)
  }
  function bouquet(x, y, z, scale = 1) {
    for (let k = 0; k < 10; k++) {
      const a = k * 2.4,
        d = (0.07 + R() * 0.24) * scale
      P(
        'rock',
        k < 4 ? 0x377148 : flowers[k % 3],
        x + d * sin(a),
        y + d * cos(a),
        z + 0.043 * k * scale,
        0.213 * scale,
        0.213 * scale,
        0.19 * scale,
      )
    }
  }
  for (let i = 0; i < 63; i++) {
    const z = -3.9 + i * 0.226
    P('block', [0x9a6247, 0x9f6d51, 0xb47d57, 0x996341][i % 4], 0, 0.494, z, 13, 0.16, 0.216)
  }
  P('block', wood, 0, 0.31, 3, 12.93, 0.29, 14.17)
  for (let x = -6; x <= 6; x += 2) P('pole', wood, x, -0.15, -3.68, 0.27, 1.33, 0.27)
  P('block', plan[2] === 0 ? 0x164168 : plan[2] === 1 ? 0xffe7d4 : 0x94371f, 0, 0.586, 4, 3.41, 0.019, 12)
  for (const side of [-1, 1]) {
    P('block', gold, side * 1.61, 0.603, 4, 0.037, 0.014, 12)
    for (let i = 0; i < 5; i++) {
      const z = -2 + i * 2.47
      P('pole', wood, side * 5.94, 2.917, z, 0.134, 4.87, 0.134)
      for (let j = 0; j <= 24; j++) {
        const f = j / 24,
          x = -5.94 + 11.88 * f,
          y = 5.35 - 0.84 * sin(PI * f)
        if (side === 1) {
          if (j < 24)
            P(
              'block',
              0x3c332c,
              x + 0.247,
              y - 0.055 * cos(PI * f),
              z,
              0.513,
              0.023,
              0.025,
              0,
              0,
              -0.218 * cos(PI * f),
            )
          P('pole', 0x483328, x, y - 0.088, z, 0.035, 0.174, 0.035)
          bulb(x, y - 0.221, z, 0.106)
        }
      }
      if (i < 4) {
        const X = side * 3.57,
          Z = z + 1.2
        P('pole', ivory, X, 1.008, Z, 2.095, 0.85, 2.095)
        P('pole', gold, X, 1.424, Z, 2.11, 0.033, 2.11)
        for (let k = 0; k < 6; k++) {
          const a = (k * tau) / 6
          const u = X + sin(a) * 1.39,
            v = Z + cos(a) * 1.39
          P('pole', gold, u, 0.865, v, 0.41, 0.54, 0.41)
          P('block', ivory, u, 1.13, v, 0.55, 0.137, 0.48, 0, a)
          P('block', gold, X + sin(a) * 1.59, 1.36, Z + cos(a) * 1.59, 0.52, 0.56, 0.075, 0, a)
          const px = X + sin(a) * 0.738,
            pz = Z + cos(a) * 0.738
          P('pole', ivory, px, 1.471, pz, 0.415, 0.048, 0.415)
          P('oval', [0xac4b34, 0xd58b41, 0x538d3e][plan[0]], px, 1.519, pz, 0.257, 0.099, 0.209)
          P('pole', 0xffe6b1, px + 0.137, 1.555, pz + 0.195, 0.074, 0.202, 0.074)
        }
        bouquet(X, 1.624, Z, 0.86)
        bulb(X, 1.94, Z)
      }
    }
    for (let j = 0; j < 6; j++) {
      const x = side * 1.94,
        z = 0.02 + 1.5 * j
      P('pole', gold, x, 0.835, z, 0.29, 0.493, 0.29)
      bulb(x, 1.16, z, 0.127)
      if (j % 2 === 0) bouquet(x, 0.73, z - 0.47, 0.68)
    }
  }
  // A circular flower arch with staggered layers of blossoms.
  for (let j = 0; j < 79; j++) {
    const a = -0.33 + (3.8 * j) / 78
    const x = 2.258 * cos(a),
      y = 1.36 + 2.27 * sin(a)
    P('pole', gold, x, y, -1.31, 0.11, 0.18, 0.119, 0, 0, a)
    if (j < 23 || j > 49 || j % 3 === 0) bouquet(x, y, -1.33, 0.56 + R() * 0.59)
    if (j % 3 === 0) bulb(x * 0.924, 1.36 + (y - 1.36) * 0.924, -1.24, 0.074)
  }
  for (let j = 0; j < 13; j++) {
    const x = (R() - 0.5) * 171,
      z = -39 - R() * 64
    P('oval', ivory, x, 0.24, z, 7, 1.42, 2)
    P('pole', 0x464345, x, 4.16, z, 0.073, 8.44, 0.073)
    const sail = new T.BufferGeometry()
    sail.setAttribute(
      'position',
      new T.Float32BufferAttribute([0, 8, 0, -3, 1, 0, 0, 1, 0, 0.19, 6, 0, 0.19, 1, 0, 2, 1, 0], 3),
    )
    const m = new T.Mesh(sail, new T.MeshBasicMaterial({ color: 0xffead4, side: T.DoubleSide }))
    m.position.set(x, 0, z)
    scene.add(m)
  }
  for (let j = 0; j < 65; j++) {
    const x = R() * 230 - 115,
      z = -92 - R() * 36
    P('rock', 0x254346, x, 0, z, 19, R() * 15, 19)
    P('block', ivory, x, 3.5, z + 9, 5, 4 + R() * 3, 4)
    for (let k = 0; k < 3; k++) P('light', 0xffdc95, x + k - 1, 4.8, z + 11.1, 0.47, 0.64, 0.16)
  }
  for (const side of [-1, 1]) {
    const x = side * 2.76
    P('block', navy, x, 1.24, -1.17, 0.55, 1.37, 0.474)
    for (let i = 0; i < 2; i++) P('pole', 0x364760, x, 1.01 + i * 0.535, -0.92, 0.395, 0.044, 0.395, PI / 2)
    if (plan[1] > 0) {
      P('pole', gold, x, 2.06, -1.17, 0.087, 0.47, 0.087)
      bulb(x, 2.36, -1.17, 0.22)
    }
  }
  flush()
  lanterns(scene, lights)
}
function actors(scene, id, plan) {
  const pair = new T.Group()
  scene.add(pair)
  pair.position.set(0, 0.61, 0.012)
  if (id === 0) {
    const left = person(pair, true, ivory, 0xce8f66, 0x462317, true)
    left.position.x = -0.467
    left.rotation.y = PI / 2
    const right = person(pair, false, navy, 0xbb7954, 0x36271d, true)
    right.position.x = 0.467
    right.rotation.y = -PI / 2
  } else if (id === 1) {
    pedestal(pair, 0, 0.526, 0, 0.46, 0.55, 1.07, navy)
    const cup = sculpture(
      pair,
      0,
      1.06,
      0,
      [
        [0, 0.001],
        [0.34, 0.01],
        [0.31, 0.11],
        [0.11, 0.15],
        [0.068, 0.51],
        [0.23, 0.62],
        [0.36, 0.784],
        [0.43, 1.05],
        [0.426, 1.14],
        [0.36, 1.14],
        [0.32, 1.015],
        [0, 0.756],
      ],
      gold,
    )
    cup.material.metalness = 0.46
    cup.material.roughness = 0.166
    for (const side of [-1, 1])
      primitive(pair, new T.TorusGeometry(0.23, 0.039, 8, 42), gold, 0.405 * side, 1.917, 0)
  } else if (id === 2) {
    const chef = person(pair, false, ivory, 0xb97655, 0x3e2716, false)
    pedestal(chef, 0, 1.89, 0, 0.159, 0.148, 0.204, ivory)
    orb(chef, 0, 2.026, 0, 0.201, 0.117, 0.202, ivory)
    primitive(pair, new T.BoxGeometry(2, 0.86, 0.79), wood, 0, 0.43, 0.706)
    for (let j = -1; j <= 1; j++) {
      pedestal(pair, j * 0.591, 0.89, 0.69, 0.253, 0.171, 0.043, ivory)
      for (let i = 0; i < 6; i++)
        orb(
          pair,
          j * 0.59 + 0.132 * sin(i),
          0.965,
          0.69 + 0.117 * cos(i),
          0.073,
          0.047,
          0.068,
          [0xb54627, 0x558637, 0xe29a38][(i + plan[0]) % 3],
        )
    }
  } else {
    const artist = person(pair, false, 0x8b2838, 0x9c6247, 0x2c1e17, false)
    const curve = new T.CatmullRomCurve3([
      new T.Vector3(0, 1.59, 0.179),
      new T.Vector3(0.086, 1.52, 0.369),
      new T.Vector3(0.22, 0.91, 0.39),
      new T.Vector3(0.38, 0.868, 0.39),
      new T.Vector3(0.434, 1.082, 0.425),
    ])
    primitive(artist, new T.TubeGeometry(curve, 28, 0.053, 9, false), gold, 0, 0, 0)
    pedestal(artist, 0.434, 1.149, 0.425, 0.139, 0.052, 0.21, gold)
  }
  const guests = []
  for (const side of [-1, 1])
    for (let j = 0; j < 5; j++) {
      const g = person(
        scene,
        j % 2,
        [0x18496c, 0xda6558, 0x292f36, 0x227561, 0xf3cb8e][j],
        j % 2 ? 0xbd7d51 : 0xe3ac77,
        0x37251d,
        false,
      )
      g.position.set(side * (j < 2 ? 3.78 : 2.29), 0.576, j < 2 ? -2.28 + j * 3.37 : 1.761 + (j - 2) * 2.46)
      g.rotation.y = -side * 1.87
      guests.push(g)
    }
  // Soft contact shadows follow the performers across the illuminated carpet.
  const shade = new T.Mesh(
    new T.PlaneGeometry(id === 0 ? 2.9 : 2.35, 1.56),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 v;void main(){gl_FragColor=vec4(.07,.025,.01,.52*pow(max(0.,1.-2.*length(v-.5)),1.6));}`,
    }),
  )
  shade.rotation.x = -PI / 2
  shade.position.y = -0.007
  pair.add(shade)
  let started
  return (t, step) => {
    if (step >= 2 && started === undefined) started = t
    pair.rotation.y =
      id === 0
        ? started === undefined
          ? 0.075 * sin(t)
          : 0.326 * (t - started)
        : id === 1
          ? 0.42 * t
          : 0.17 * sin(t * 1.62)
    pair.position.x = sin(t * 1.22) * (id === 0 ? 0.13 : 0)
    guests.forEach((g, i) => (g.rotation.z = sin(t * 1.96 + i) * 0.039))
  }
}
export function pier(canvas, id, plan) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true })
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(49, 1, 0.11, 1100)
  const sky = horizon(scene, [1, 0, 1, 2][id])
  setDress(scene, id, plan)
  const dance = actors(scene, id, plan)
  // Choreographed light fountains on the water behind the pier.
  const spray = new T.BufferGeometry(),
    points = new T.BufferAttribute(new Float32Array(1440 * 3), 3)
  spray.setAttribute('position', points)
  const sprayMat = new T.PointsMaterial({
    size: 0.064,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
    blending: T.AdditiveBlending,
    color: [0xffcc99, 0x77eeff, 0xffad47, 0xc799ff][id],
  })
  const jets = new T.Points(spray, sprayMat)
  jets.frustumCulled = false
  scene.add(jets)
  const stageLight = new T.PointLight(0xffcc91, 29, 12)
  stageLight.position.set(-1.67, 4.24, 2.35)
  scene.add(stageLight)
  const edge = new T.PointLight(0x82caff, 18, 9)
  edge.position.set(2.3, 3.21, -1.8)
  scene.add(edge)
  // Individually tumbling paper petals with gravity and cross-wind.
  const confetti = new T.InstancedMesh(
    new T.PlaneGeometry(0.058, 0.104),
    new T.MeshBasicMaterial({ side: T.DoubleSide }),
    238,
  )
  const tmp = new T.Object3D()
  for (let j = 0; j < confetti.count; j++)
    confetti.setColorAt(j, new T.Color([0xffdf95, 0xf89494, 0xfff6df, 0xf3b83b][j % 4]))
  confetti.frustumCulled = false
  scene.add(confetti)
  let w, h
  return {
    paint(t, view, step, reduced) {
      if (innerWidth !== w || innerHeight !== h) {
        w = innerWidth
        h = innerHeight
        cam.aspect = w / h
        cam.fov = w < h ? 53 : 43
        cam.updateProjectionMatrix()
        renderer.setPixelRatio(Math.min(1.8, devicePixelRatio, Math.sqrt(1430000 / (w * h))))
        renderer.setSize(w, h, false)
      }
      const a = reduced ? 0 : t
      sky.update({ x: 410, z: 315, yaw: 0, speed: 0 }, a)
      dance(a, step)
      jets.visible = step >= 2 && !reduced
      if (jets.visible) {
        for (let j = 0; j < points.count; j++) {
          const nozzle = j % 12,
            side = nozzle < 6 ? 1 : -1,
            k = nozzle % 6
          const time = (j * 0.618 + a * 0.65) % 1.42
          const h = (step === 3 ? 4.7 : 2.7) + 1.5 * sin(2.7 * (a - time) + k * 0.89)
          points.setXYZ(
            j,
            side * (2.95 + 0.89 * k - time * (1.8 + 0.37 * sin(j * 28.2))),
            0.06 + h * time * (1.42 - time) * 2,
            -5.3 + time * 0.46 * cos(j * 1.849),
          )
        }
        points.needsUpdate = true
      }
      confetti.visible = step >= 3 && !reduced
      if (confetti.visible) {
        for (let j = 0; j < confetti.count; j++) {
          const dt = (a + j * 0.037) % 4.27
          tmp.position.set(
            (rand(j, 19) - 0.5) * 7 + 0.37 * sin(dt * 3 + j),
            5.75 - dt * 0.62 - dt * dt * 0.162 + 0.108 * sin(j + dt * 5),
            rand(j, 24) * 4.49 - 0.7,
          )
          tmp.rotation.set(a * 4 + j, dt * 3, j + a * 1.8)
          tmp.updateMatrix()
          confetti.setMatrixAt(j, tmp.matrix)
        }
        confetti.instanceMatrix.needsUpdate = true
      }
      stageLight.intensity = step ? 34 + 3.5 * sin(a * 2) : 23
      const portrait = w < h
      const dist = (portrait ? [10.9, 6.13, 10.2] : [7.95, 5.26, 12.6])[view]
      const angle =
        view === 2
          ? 0.43 + 0.131 * sin(a * 0.27)
          : view === 1
            ? -0.215 + 0.151 * sin(a * 0.33)
            : 0.124 * sin(a * 0.237)
      cam.position.set(dist * sin(angle), view === 2 ? 7.1 : view === 1 ? 1.8 : 2.62, dist * cos(angle))
      cam.lookAt(0, portrait ? 1.196 : 1.668, 0)
      renderer.render(scene, cam)
    },
    dispose() {
      sky.dispose()
      scene.traverse((o) => {
        if (o.isInstancedMesh) o.dispose()
        o.geometry?.dispose()
        o.material?.dispose()
      })
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
