import * as T from 'three'
import { rand } from './engine.js'
const pi = Math.PI,
  tau = pi * 2
const ivory = 0xeee2cb,
  cream = 0xfff7e8,
  bronze = 0x4c3327,
  teak = 0x955b35,
  brass = 0xd1a260,
  stone = 0xdac7a9,
  black = 0x293436
// Tileable surfaces. Repeating stone pores, joints and grain carry through the resort.
function surface(kind) {
  const c = document.createElement('canvas'),
    x = c.getContext('2d')
  c.width = c.height = 512
  x.fillStyle = '#fffbf4'
  x.fillRect(0, 0, 512, 512)
  const wood = kind === 'wood'
  for (let i = 0; i < 12000; i++) {
    const v = rand(i, 2)
    x.fillStyle = 'rgba(84,53,25,' + (wood ? 0.07 : v < 0.05 ? 0.23 : 0.095) * rand(i, 6) + ')'
    x.fillRect(rand(i, 3) * 512, rand(i, 5) * 512, wood ? rand(i, 7) * 78 : 1 + v * 5, rand(i, 9) * 2 + 0.5)
  }
  if (kind === 'floor') {
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 4; j++) {
        x.fillStyle = 'rgba(131,97,73,' + rand(i, j) * 0.105 + ')'
        x.fillRect(j * 128, i * 64, 128, 64)
        x.strokeStyle = '#948574aa'
        x.lineWidth = 0.9
        x.strokeRect(j * 128, i * 64, 128, 64)
      }
  }
  const t = new T.CanvasTexture(c)
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.anisotropy = 4
  t.colorSpace = T.SRGBColorSpace
  return t
}
function lettering(scene, text, w, h, x, y, z) {
  const c = document.createElement('canvas')
  c.width = 1024
  c.height = 220
  const g = c.getContext('2d')
  g.font = '145px Cormorant, Georgia, serif'
  g.fillStyle = '#ffdfa1'
  g.textAlign = 'center'
  g.fillText(text, 512, 153)
  const tx = new T.CanvasTexture(c)
  tx.colorSpace = T.SRGBColorSpace
  const panel = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false }),
  )
  panel.position.set(x, y, z)
  scene.add(panel)
}
export function makeResort(scene, atlas) {
  const sample = (col, row) => {
    const mat = atlas.clone()
    mat.repeat.set(0.324, 0.324)
    mat.offset.set(0.004 + col / 3, 0.004 + (2 - row) / 3)
    mat.needsUpdate = true
    return mat
  }
  const stoneTex = sample(0, 1),
    woodTex = sample(1, 1),
    suiteTex = sample(2, 1),
    roomTex = sample(2, 2),
    weave = sample(0, 2),
    art = sample(1, 2)
  const canv = document.createElement('canvas')
  canv.width = canv.height = 128
  const ctx = canv.getContext('2d'),
    g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(41,20,7,.63)')
  g.addColorStop(0.45, 'rgba(41,20,7,.34)')
  g.addColorStop(1, 'rgba(41,20,7,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  const shadowTexture = new T.CanvasTexture(canv)
  function contact(x, z, w, d, y = 0.012) {
    obj('flat', 'contact', 0xffffff, x, y, z, w, d, 1, -pi / 2)
  }

  let id = 0
  const rng = () => rand(++id, 665),
    range = (a, b) => a + rng() * (b - a)
  const floor = surface('floor'),
    rock = surface('rock'),
    grain = surface('wood')
  const mats = {
    contact: new T.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false }),
    stone: new T.MeshLambertMaterial({ map: stoneTex }),
    trim: new T.MeshLambertMaterial({ map: woodTex }),
    rug: new T.MeshLambertMaterial({ map: weave }),
    art: new T.MeshLambertMaterial({ map: art }),
    view1: new T.MeshStandardMaterial({
      map: suiteTex,
      emissiveMap: suiteTex,
      emissive: 0xffdc9a,
      emissiveIntensity: 0.42,
    }),
    view2: new T.MeshStandardMaterial({
      map: roomTex,
      emissiveMap: roomTex,
      emissive: 0xffdc9a,
      emissiveIntensity: 0.35,
    }),
    wall: new T.MeshLambertMaterial({ map: rock }),
    wood: new T.MeshLambertMaterial({ map: grain }),
    solid: new T.MeshLambertMaterial(),
    cloth: new T.MeshLambertMaterial({ side: T.DoubleSide }),
    glass: new T.MeshPhongMaterial({
      shininess: 55,
      specular: 0xbddceb,
      transparent: true,
      opacity: 0.29,
      depthWrite: false,
    }),
    light: new T.MeshBasicMaterial(),
    pane: new T.MeshPhongMaterial({
      specular: 0xa9c7cb,
      shininess: 44,
      emissive: 0xffa751,
      emissiveIntensity: 0.03,
    }),
    hill: new T.MeshLambertMaterial({ flatShading: true }),
  }
  const shapes = {
    flat: new T.PlaneGeometry(),
    cube: new T.BoxGeometry(),
    ell: new T.SphereGeometry(0.5, 10, 7),
    ball: new T.IcosahedronGeometry(0.5, 0),
    cyl: new T.CylinderGeometry(0.5, 0.5, 1, 12),
    disc: new T.CylinderGeometry(0.5, 0.5, 1, 24),
    pot: new T.CylinderGeometry(0.5, 0.36, 1, 12),
    cone: new T.CylinderGeometry(0.04, 0.5, 1, 10),
    taper: new T.CylinderGeometry(0.3, 0.5, 1, 10),
  }
  const groups = new Map(),
    tmp = new T.Object3D(),
    obstacles = []
  let stage = 0
  const additions = []
  function obj(shape, mat, color, x, y, z, w, h, d, ax = 0, ay = 0, az = 0) {
    const key = shape + ':' + mat + ':' + stage
    if (!groups.has(key)) groups.set(key, [])
    tmp.position.set(x, y, z)
    tmp.rotation.set(ax, ay, az)
    tmp.scale.set(w, h, d)
    tmp.updateMatrix()
    groups.get(key).push([tmp.matrix.clone(), color])
  }
  function box(x, y, z, w, h, d, c, m = 'wall', ax = 0, ay = 0, az = 0) {
    obj('cube', m, c, x, y, z, w, h, d, ax, ay, az)
  }
  function wood(x, y, z, w, h, d, c = teak, ax = 0, ay = 0, az = 0) {
    box(x, y, z, w, h, d, c, 'wood', ax, ay, az)
  }
  function cyl(x, y, z, w, h, c, m = 'solid', g = 'cyl') {
    obj(g, m, c, x, y, z, w, h, w)
  }
  function stop(x, z, w, d) {
    obstacles.push([x - w / 2 - 0.21, x + w / 2 + 0.21, z - d / 2 - 0.21, z + d / 2 + 0.21])
  }
  function apron(x, z, w, d, c = ivory) {
    const map = floor.clone()
    map.repeat.set(w / 6, d / 6)
    const mesh = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshLambertMaterial({ map, color: c }))
    mesh.rotation.x = -pi / 2
    mesh.position.set(x, 0, z)
    mesh.receiveShadow = true
    scene.add(mesh)
    box(x, -1.06, z, w, 2.1, d, stone)
  }
  apron(0, -4.5, 68, 21)
  apron(0, 17.75, 68, 3.5)
  for (const side of [-1, 1]) apron(23.5 * side, 11, 21, 10)
  box(0, -1.3, 11, 26, 0.1, 10, 0x47cacf)
  for (const side of [-1, 1]) {
    box(0, 0.016, 11 + 5.15 * side, 26.6, 0.044, 0.3, cream)
    box(13.15 * side, 0.016, 11, 0.3, 0.044, 10, cream)
  }
  stop(0, 11, 26, 10)
  // Portico and central reception hall.
  box(0, 3.84, -14.2, 15, 7.68, 0.5, ivory)
  box(0, 7.66, -9.3, 15.4, 0.4, 11.4, stone)
  wood(0, 7.14, -3.6, 15.3, 0.82, 0.56, bronze)
  wood(0, 5.08, -3.72, 14.4, 0.16, 0.3, bronze)
  box(0, 5.9, -3.81, 14, 1.6, 0.045, 0x638f99, 'glass')
  for (let i = -6; i <= 6; i++) wood(i, 5.94, -3.74, 0.065, 1.72, 0.1, bronze)
  lettering(scene, 'M A R E A', 5.3, 0.95, 0, 7.14, -3.31)
  for (let i = 0; i < 42; i++) wood(-7.2 + i * 0.35, 7.38, -9, 0.12, 0.23, 10.35, teak)
  for (const side of [-1, 1]) {
    box(side * 7, 3.63, -9.3, 0.42, 7.3, 11.4, 0xfffbe9, 'stone')
    stop(side * 7, -9.3, 0.42, 11.4)
    for (let i = 0; i < 8; i++) wood(side * (4.44 + 0.34 * i), 3.43, -3.82, 0.14, 6.86, 0.64, bronze)
    stop(side * 5.7, -3.82, 2.8, 0.64)
    wood(side * 3.77, 2.5, -3.73, 0.18, 5, 0.18, bronze)
    stop(side * 3.77, -3.73, 0.18, 0.18)
    box(side * 4.95, 0.36, -8.55, 1.38, 0.56, 3.5, 0xd8c1a4)
    box(side * 5.49, 0.74, -8.55, 0.36, 0.92, 3.5, ivory)
    stop(side * 4.95, -8.55, 1.4, 3.6)
    for (let i = 0; i < 3; i++)
      box(
        side * 4.98,
        0.86,
        -9.58 + i,
        0.34,
        0.59,
        0.79,
        i === 1 ? 0x879987 : cream,
        'solid',
        0,
        0,
        side * -0.16,
      )
    cyl(side * 3.3, 0.29, -8.55, 1.32, 0.08, teak, 'wood', 'disc')
    cyl(side * 3.3, 0.14, -8.55, 0.23, 0.29, bronze)
    stop(side * 3.3, -8.55, 1.2, 1.2)
  }
  wood(0, 3.45, -13.8, 9.8, 6.8, 0.25, bronze)
  for (let i = -23; i <= 23; i++) wood(0.21 * i, 3.48, -13.6, 0.06, 6.8, 0.17, teak)
  lettering(scene, 'M A R E A', 5, 1, 0, 3.25, -13.45)
  box(0, 0.57, -11.6, 6.6, 1.14, 1.15, 0xfff8dd, 'stone')
  wood(0, 1.17, -11.6, 6.75, 0.09, 1.24, bronze)
  stop(0, -12.5, 6.68, 3)
  for (let i = -1; i <= 1; i++) {
    box(i * 2, 1.5, -11.86, 0.65, 0.39, 0.075, black)
    box(i * 2, 1.31, -11.86, 0.09, 0.25, 0.09, black)
  }
  for (let i = 0; i < 18; i++) {
    const x = range(-3.6, 3.6),
      z = range(-10.8, -5.2),
      y = range(3.36, 6.4)
    cyl(x, (7.55 + y) / 2, z, 0.022, 7.55 - y, bronze)
    obj('ell', 'light', 0xffdd94, x, y, z, 0.36, 0.53, 0.36)
    cyl(x, y + 0.25, z, 0.12, 0.13, brass)
  }
  // Recessed rooms and terraces, one furnished suite accessible from the promenade.
  function bed(x, y, z) {
    wood(x, y + 0.28, z, 2.64, 0.46, 2.7, teak)
    box(x, y + 0.604, z, 2.58, 0.33, 2.71, cream)
    box(x, y + 0.786, z + 0.7, 2.66, 0.07, 0.72, 0xfff5d7, 'rug')
    for (const k of [-1, 1]) {
      obj('ell', 'solid', 0xfff5df, x + 0.59 * k, y + 0.88, z - 1, 1.06, 0.38, 0.74, 0.27)
      wood(x + 1.65 * k, y + 0.37, z - 1.04, 0.54, 0.64, 0.63, teak)
      cyl(x + 1.65 * k, y + 0.9, z - 1.04, 0.07, 0.48, brass)
      cyl(x + 1.65 * k, y + 1.2, z - 1.04, 0.42, 0.34, 0xffdfae, 'light', 'taper')
    }
  }
  function wing(x, level, suite = false) {
    const y = level * 3.52
    box(x, y + 1.76, -13.94, 5.2, 3.52, 0.34, ivory)
    box(x, y + 1.76, -9.17, 5.15, 3.52, 9.4, 0xc8ac8e)
    if (suite) {
      // Interior walls are modeled separately instead of a closed volume.
      groups.get('cube:wall:' + stage).pop()
      box(x, 1.52, -13.64, 4.6, 3, 0.16, 0xffefde, 'trim')
      box(x, 2.08, -13.5, 2.15, 1.3, 0.105, bronze)
      box(x, 2.08, -13.436, 2.02, 1.19, 0.03, 0xfff6ef, 'art')
      box(x - 2.18, 1.68, -8.96, 0.08, 1.4, 2.16, bronze)
      box(x - 2.125, 1.68, -8.96, 0.03, 1.26, 2, 0x152125, 'pane')
      box(x + 1.49, 0.19, -8.4, 0.51, 0.33, 0.51, brass)
      cyl(x + 1.48, 0.67, -8.4, 0.18, 0.35, 0x537474)
      for (let j = 0; j < 21; j++)
        obj(
          'ball',
          'solid',
          j % 2 ? 0xb2235d : 0xf25794,
          x + 1.48 + range(-0.18, 0.18),
          0.84 + range(-0.08, 0.17),
          -8.4 + range(-0.15, 0.15),
          0.144,
          0.17,
          0.14,
        )
      contact(x, -11.96, 4.65, 4.68, 0.07)
      contact(x + 1.46, -8.46, 1.34, 1.34, 0.07)
      bed(x, y, -12.05)
      stop(x, -12, 4, 3)
      box(x, y + 0.04, -9.2, 4, 0.05, 3, 0xffe8c5, 'rug')
      cyl(x + 1.48, y + 0.46, -8.4, 0.95, 0.09, ivory, 'wall', 'disc')
      cyl(x + 1.48, y + 0.23, -8.4, 0.22, 0.43, bronze)
      stop(x + 1.48, -8.4, 0.95, 0.95)
      box(x - 2.35, 1.75, -9.3, 0.24, 3.5, 10, stone)
      stop(x - 2.35, -9.3, 0.24, 10)
      for (let j = 0; j < 11; j++) wood(x + 2.36, 1.75, -13.51 + j * 0.29, 0.08, 3.5, 0.11, bronze)
    }
    box(x, y + 3.54, -8.27, 5.22, 0.26, 12.1, ivory)
    for (const a of [-1, 1]) {
      box(x + a * 2.45, y + 1.69, -3.52, 0.29, 3.44, 2.33, 0xf7efdf, 'stone')
      wood(x + a * 2.23, y + 1.68, -4.33, 0.13, 3.35, 0.18, bronze)
      if (!suite && a === 1)
        box(x, y + 1.68, -4.41, 4.6, 3.26, 0.058, 0xfffaff, rng() < 0.5 ? 'view1' : 'view2')
      for (let j = 0; j < (suite ? 5 : 1); j++)
        box(x + a * (2.12 - 0.135 * j), y + 1.59, -4.24 + Math.sin(j * 3) * 0.06, 0.14, 3.15, 0.23, ivory)
    }
    if (!suite) wood(x, y + 1.65, -4.3, 0.115, 3.3, 0.19, bronze)
    wood(x, y + 3.17, -3.56, 4.82, 0.23, 2.75, teak)
    for (let i = 0; i < 6; i++) wood(x, y + 3.03, -4.2 + i * 0.38, 4.66, 0.1, 0.11, bronze)
    if (level) {
      box(x, y + 0.61, -2.28, 4.95, 0.94, 0.05, 0x99cbd2, 'glass')
      wood(x, y + 1.1, -2.28, 5.17, 0.075, 0.095, bronze)
      cyl(x + 0.65, y + 0.49, -3.45, 0.86, 0.08, teak, 'wood')
      cyl(x + 0.65, y + 0.27, -3.45, 0.1, 0.46, black)
      box(x - 0.67, y + 0.36, -3.44, 0.73, 0.55, 0.72, ivory)
      box(x - 0.67, y + 0.79, -3.78, 0.73, 0.38, 0.13, ivory)
    }
  }
  for (const side of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const x = side * (9.65 + j * 5.17)
      for (let k = 0; k < 3; k++) wing(x, k, side === -1 && j === 0 && k === 0)
      if (side !== -1 || j !== 0) stop(x, -8.28, 5.17, 12)
      if (j !== 1)
        for (let k = 0; k < 65; k++) {
          const v = rng(),
            z = -2.14 + range(0, 0.32)
          obj(
            'ball',
            'solid',
            rng() < 0.36 ? 0x48672d : rng() < 0.5 ? 0xde216a : 0xb11b56,
            x + 1.89 + range(-0.92, 0.97) * (1 - v * 0.7),
            7.59 - 3.4 * v,
            z,
            range(0.17, 0.52),
            range(0.27, 0.63),
            0.34,
          )
        }
    }
    box(side * 17.39, 10.86, -8.3, 20.9, 0.64, 12.15, stone)
    box(side * 17.39, 11.22, -8.3, 20.96, 0.13, 12.24, cream)
  }
  for (let i = 1; i <= 3; i++) {
    stage = i
    wing(-30.3, i - 1)
    if (i === 1) stop(-30.3, -8.28, 5.17, 12)
  }
  stage = 0
  // Outdoor dining pavilion, teak lattice roof and pendant fixtures.
  for (const x of [17.7, 24.3, 30.9])
    for (const z of [0.7, 7.2, 13.7]) {
      wood(x, 2.2, z, 0.34, 4.4, 0.34, bronze)
      stop(x, z, 0.34, 0.34)
      wood(x, 4.19, 7.24, 0.27, 0.36, 14.34, bronze)
    }
  for (const z of [0.54, 7.2, 13.86]) wood(24.3, 4.28, z, 14.4, 0.43, 0.32, teak)
  for (let i = 0; i < 48; i++) wood(17.25 + i * 0.3, 4.55, 7.2, 0.19, 0.19, 14.37, teak)
  for (const x of [20.9, 27.6])
    for (const z of [3.8, 10.3]) {
      contact(x, z, 4.84, 4.84)
      cyl(x, 0.8, z, 2.3, 0.12, ivory, 'wall', 'disc')
      cyl(x, 0.4, z, 0.36, 0.86, bronze)
      stop(x, z, 3.6, 3.6)
      for (let j = 0; j < 6; j++) {
        const a = (j * tau) / 6,
          dx = Math.cos(a),
          dz = Math.sin(a)
        cyl(x + dx * 0.89, 0.869, z + dz * 0.89, 0.43, 0.014, 0xb78756)
        cyl(x + dx * 1.44, 0.56, z + dz * 1.44, 0.59, 0.1, ivory, 'solid', 'disc')
        contact(x + dx * 1.44, z + dz * 1.44, 1.04, 1.04)
        cyl(x + dx * 0.89, 0.88, z + dz * 0.89, 0.35, 0.035, cream)
        cyl(x + dx * 0.78, 0.99, z + dz * 0.66, 0.095, 0.24, 0x90bbc3, 'glass')
        cyl(x + dx * 1.44, 0.47, z + dz * 1.44, 0.63, 0.14, teak, 'wood')
        cyl(x + dx * 1.44, 0.237, z + dz * 1.44, 0.24, 0.49, bronze)
        wood(x + dx * 1.71, 0.83, z + dz * 1.71, 0.095, 0.69, 0.56, teak, 0, -a)
      }
      cyl(x, 1.04, z, 0.24, 0.39, 0xa4926f)
      for (let k = 0; k < 8; k++)
        obj(
          'ball',
          'solid',
          0xc32562,
          x + range(-0.19, 0.19),
          1.31 + rng() * 0.1,
          z + range(-0.19, 0.19),
          0.21,
          0.21,
          0.21,
        )
      cyl(x, 3.85, z, 0.035, 1.35, bronze)
      obj('ell', 'light', 0xffd294, x, 3.08, z, 0.71, 0.89, 0.71)
    }
  // Front deck and the marina.
  for (let j = 0; j < 66; j++) wood(0, -0.1, 19.62 + j * 0.27, 4, 0.19, 0.259, j % 2 ? 0x996643 : 0xad7d58)
  for (const side of [-1, 1])
    for (let j = 0; j < 8; j++) {
      const z = 19.66 + 2.43 * j
      cyl(side * 1.9, -0.75, z, 0.22, 3.1, bronze, 'wood')
      cyl(side * 1.9, 0.83, z, 0.24, 0.105, 0xffebbd, 'light')
      if (j < 7) wood(side * 1.9, 0.57, z + 1.21, 0.068, 0.068, 2.42, brass)
    }
  function lounger(x, z) {
    contact(x, z, 1.66, 3.28)
    wood(x, 0.27, z, 0.91, 0.19, 2.1, teak)
    for (const d of [-1, 1]) wood(x, 0.12, z + d * 0.85, 0.8, 0.26, 0.09, bronze)
    box(x, 0.43, z + 0.35, 0.84, 0.14, 1.41, cream)
    box(x, 0.67, z - 0.68, 0.84, 0.16, 0.85, cream, 'solid', 0.62)
    box(x, 0.52, z + 0.71, 0.86, 0.06, 0.38, 0xa0b7bc)
  }
  function shade(x, z) {
    cyl(x, 1.31, z, 0.055, 2.62, bronze)
    cyl(x, 2.57, z, 3.35, 0.53, cream, 'cloth', 'cone')
    cyl(x, 2.87, z, 0.09, 0.15, brass)
    for (let k = 0; k < 10; k++) {
      const a = (tau * k) / 10
      obj(
        'cube',
        'wood',
        stone,
        x + 0.789 * Math.sin(a),
        2.562,
        z + 0.789 * Math.cos(a),
        0.025,
        0.035,
        1.56,
        Math.cos(a) * 0.29,
        a,
        -Math.sin(a) * 0.29,
      )
    }
  }
  for (const x of [-11.2, -7.35, -3.5, 3.5, 7.35, 11.2]) {
    for (const a of [-1, 1]) lounger(x + 0.71 * a, 4.6)
    shade(x, 3.86)
    stop(x, 4.58, 2.27, 2.14)
  }
  for (let k = 1; k <= 3; k++) {
    stage = k + 3
    const z = 1 + 5 * k
    for (const dx of [-1.8, 1.8])
      for (const dz of [-1.8, 1.8]) wood(-21 + dx, 1.49, z + dz, 0.105, 3, 0.105, teak)
    box(-21, 3, z, 3.8, 0.19, 3.8, cream)
    box(-21, 0.43, z, 3, 0.64, 3, ivory)
    box(-21, 0.89, z - 1.2, 3, 0.39, 0.59, 0x8ab2ab)
  }
  stage = 0
  // Solar arrays installed on the roof, and suite furnishings.
  for (let level = 1; level <= 3; level++) {
    stage = 6 + level
    for (const side of [-1, 1])
      for (let j = 0; j < 5; j++) {
        const x = side * (8.84 + 2.96 * j)
        box(x, 13.72, -13.06 + level * 1.46, 2.86, 0.14, 1.4, 0x25465b, 'solid', 0.19)
        for (let l = -2; l <= 2; l++)
          box(x + l * 0.56, 13.798, -13.06 + level * 1.46, 0.025, 0.015, 1.39, 0x7598aa, 'solid', 0.19)
      }
  }
  stage = 10
  for (const dx of [-1, 1]) {
    const x = -9.65 + dx * 1.69
    box(x, 1.45, -13.43, 0.6, 2.82, 0.08, 0xffedcc, 'stone')
    cyl(x, 2.73, -13.03, 0.018, 1.37, brass)
    obj('ell', 'light', 0xffdc98, x, 1.91, -13.03, 0.24, 0.32, 0.24)
  }
  stage = 0
  // Palm crowns are individual arched fronds with paired, drooping leaflets.
  const positions = [],
    colors = []
  function tri(a, b, c, tint) {
    positions.push(...a, ...b, ...c)
    for (let j = 0; j < 3; j++) colors.push(tint.r, tint.g, tint.b)
  }
  function palm(x, z, h) {
    contact(x, z, 3.7, 3.7)
    stop(x, z, 0.72, 0.72)
    cyl(x, h / 2, z, 0.43, h, 0x775339, 'wood', 'taper')
    for (let j = 0; j < h / 0.19; j++)
      cyl(x, 0.192 * j, z, 0.46 - j * 0.004, 0.072, j % 2 ? 0x735034 : 0x92734c, 'wood', 'pot')
    for (let j = 0; j < 19; j++) {
      const a = j * 2.4,
        dx = Math.cos(a),
        dz = Math.sin(a),
        length = range(2.2, 3.5) * (1 - j * 0.021)
      const up = 1.5 + j * 0.145,
        curve = range(2.1, 3.1),
        shade = new T.Color().setHSL(0.189 + range(-0.036, 0.045), 0.47, range(0.095, 0.225))
      const pt = (t, d = 0) => [
        x + length * dx * t - dz * d,
        h + t * up - t * t * curve - Math.abs(d) * 0.63,
        z + length * dz * t + dx * d,
      ]
      for (let k = 0; k < 17; k++) {
        const t = k / 17,
          a = pt(t),
          b = pt(t + 0.066)
        for (const side of [-1, 1]) {
          const w = (0.13 + 0.33 * Math.sin(t * pi)) * side
          const c = pt(t + 0.12, w),
            d = pt(t + 0.158, w * 0.91),
            mid = pt(t + 0.08, w * 0.54)
          tri(a, b, mid, shade)
          tri(a, c, d, shade)
          tri(d, b, a, shade)
        }
      }
    }
    for (let k = 0; k < 14; k++) {
      const a = k * 2.4
      obj(
        'ell',
        'solid',
        rng() < 0.5 ? 0x517737 : 0x718e35,
        x + 0.38 * Math.cos(a),
        0.21,
        z + 0.38 * Math.sin(a),
        0.37,
        0.68,
        0.41,
      )
    }
  }
  for (const [x, z, h] of [
    [-14.85, 4.35, 6.1],
    [14.8, 4.35, 5.6],
    [-16.2, 14.64, 6.9],
    [16.2, 15.6, 6.5],
    [-6, 0, 5.7],
    [6, 0, 5.5],
    [-26, 1.8, 7.1],
    [32.3, 16.25, 6.3],
    [-27, 16.3, 5.6],
    [31, -3, 7.8],
  ])
    palm(x, z, h)
  const leaves = new T.BufferGeometry()
  leaves.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  leaves.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  leaves.computeVertexNormals()
  const canopy = new T.Mesh(leaves, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }))
  canopy.castShadow = true
  canopy.receiveShadow = true
  scene.add(canopy)
  function planter(x, z, w) {
    stop(x, z, w, 0.92)
    box(x, 0.29, z, w, 0.58, 0.92, stone)
    for (let j = 0; j < w * 9; j++) {
      const l = x + (rng() - 0.5) * w,
        y = 0.58 + rng() * 0.48,
        t = z + (rng() - 0.5) * 0.62
      obj('ball', 'solid', rng() < 0.6 ? 0x4d6933 : 0x718239, l, y, t, 0.79, 0.78, 0.68)
      if (j % 2)
        for (let k = 0; k < 4; k++)
          obj(
            'ball',
            'solid',
            rng() < 0.62 ? 0xe3306e : 0xac2346,
            l + range(-0.22, 0.22),
            y + 0.25 + rng() * 0.14,
            t + 0.13,
            0.23,
            0.2,
            0.26,
          )
    }
  }
  for (const side of [-1, 1]) {
    planter(side * 18.4, -0.42, 10.8)
    planter(side * 8.24, 18.52, 10.7)
    obj('ell', 'hill', 0x967955, 40 * side, -3.13, -9, 20, 8.3, 40)
    for (let j = 0; j < 55; j++) {
      const x = range(35, 43) * side,
        z = range(-30, 4)
      obj(
        'ell',
        'hill',
        rng() < 0.5 ? 0x385f35 : 0x637736,
        x,
        range(-0.7, 0.2),
        z,
        range(3, 6),
        range(3, 5),
        range(3, 6),
      )
    }
  }
  for (let j = 0; j < 85; j++) {
    const x = range(-35, 35)
    obj(
      'ball',
      'hill',
      rng() < 0.5 ? 0xab9075 : 0x887962,
      x,
      -1.36,
      range(19.3, 20.38),
      range(0.46, 1.51),
      range(0.5, 2.82),
      range(0.66, 2.1),
    )
  }
  // Low walls, swings of the shoreline and shaded roof loggias
  for (const side of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const x = side * (9.65 + j * 5.17)
      box(x, 11.63, -13.78, 5.19, 0.81, 0.25, ivory)
      box(x, 11.56, -2.39, 5.19, 0.62, 0.27, ivory)
      if (j < 3) {
        box(x, 12.28, -10.72, 5.24, 2.1, 5.5, 0xf9f4eb, 'stone')
        box(x, 13.44, -10.72, 5.34, 0.24, 5.71, cream)
        box(x, 12.25, -7.933, 4.71, 2.05, 0.09, 0xffffff, 'view2')
        for (let b = 0; b < 11; b++) wood(x + (b - 5) * 0.45, 13.32, -6.4, 0.18, 0.13, 3.21, teak)
      }
      for (let k = 0; k < 6; k++)
        obj('ell', 'solid', 0x547436, x + range(-2, 2), 11.72, -2.6, 0.63, range(0.28, 1.06), 0.88)
    }
    for (let j = 0; j < 3; j++) planter(side * 32.84, 3 + j * 6, 1.8)
    for (let n = 0; n < 86; n++) {
      const x = side * range(33.8, 36.5),
        z = range(-19, 19)
      obj(
        'ell',
        'hill',
        rng() < 0.5 ? 0x8b744e : 0x796656,
        x,
        range(-1.25, -0.58),
        z,
        2.45,
        range(1, 2.98),
        2.32,
      )
    }
    for (let n = 0; n < 5; n++) {
      const x = side * (3.4 + n * 6.5)
      obj('ell', 'hill', 0x786447, x, -3, -17, 13.6, 6.4, 10)
      for (let b = 0; b < 12; b++)
        obj(
          'ell',
          'hill',
          b % 2 ? 0x627635 : 0x3b5325,
          x + range(-4, 4),
          range(-1, 0.19),
          -17 + range(-2, 2),
          4.3,
          range(2, 6),
          3.7,
        )
    }
  }
  for (let j = 0; j < 4; j++) {
    const x = -10.78 + j * 7.11
    for (let i = 0; i < 5; i++) box(x, 3.25 + i * 0.89, -14.449, 5.8, 0.55, 0.12, teak)
  }
  contact(0, -11.32, 10.4, 3.8)
  for (const side of [-1, 1]) {
    contact(side * 4.63, -8.65, 3.4, 5.6)
    contact(side * 3.3, -8.55, 2.3, 2.3)
    for (const z of [-5.35, -11.68]) {
      const x = side * 5.4
      stop(x, z, 0.68, 0.68)
      cyl(x, 0.49, z, 0.79, 0.98, 0xa76c41, 'solid', 'pot')
      for (let k = 0; k < 23; k++) {
        const angle = k * 2.4,
          length = range(0.4, 1)
        obj(
          'ell',
          'solid',
          k % 3 ? 0x516c36 : 0x819345,
          x + 0.33 * Math.cos(angle),
          1.37 + length * 0.28,
          z + 0.33 * Math.sin(angle),
          0.22,
          1.74 * length,
          0.23,
          Math.sin(angle) * 0.55,
          0,
          -Math.cos(angle) * 0.55,
        )
      }
      contact(x, z, 2.46, 2.46)
    }
  }
  for (const x of [-30.1, -25.7])
    for (const z of [5.34, 11.87]) {
      for (const d of [-1, 1]) lounger(x + d * 0.63, z)
      shade(x, z - 0.74)
      stop(x, z, 2.27, 2.14)
    }
  for (let j = 0; j < 8; j++) {
    const x = range(-90, 90),
      z = range(58, 112)
    obj('ell', 'solid', cream, x, -0.97, z, 7.4, 1.29, 2.6)
    cyl(x, 3, z, 0.094, 8.7, ivory)
    const sail = new T.BufferGeometry().setFromPoints([
      new T.Vector3(x, 0.4, z),
      new T.Vector3(x, 7.41, z),
      new T.Vector3(x + 3.54, 0.49, z - 0.26),
    ])
    sail.computeVertexNormals()
    scene.add(new T.Mesh(sail, mats.cloth))
  }
  for (const [key, items] of groups) {
    const [shape, mat, part] = key.split(':')
    const mesh = new T.InstancedMesh(shapes[shape], mats[mat], items.length)
    items.forEach(([matrix, col], i) => {
      mesh.setMatrixAt(i, matrix)
      mesh.setColorAt(i, new T.Color(col))
    })
    mesh.castShadow = !['glass', 'hill', 'light', 'contact'].includes(mat)
    mesh.receiveShadow = !['light', 'contact'].includes(mat)
    mesh.computeBoundingSphere()
    scene.add(mesh)
    if (+part) additions.push([mesh, +part])
  }
  return {
    update(s) {
      for (const [mesh, i] of additions)
        mesh.visible =
          i <= 3
            ? s.level[0] >= i
            : i <= 6
              ? s.level[2] >= i - 3
              : i <= 9
                ? s.level[5] >= i - 6
                : s.level[4] > 0
    },
    tint(night) {
      mats.view1.emissiveIntensity = 0.33 + night * 0.74
      mats.view2.emissiveIntensity = 0.24 + night * 0.71
    },
    canWalk(x, z, s) {
      if (z > 19.22) return Math.abs(x) < 1.64 && z < 36.85
      if (Math.abs(x) > 32.85 || z < -13.5) return false
      if (Math.abs(x + 21) < 2.15 && [6, 11, 16].slice(0, s.level[2]).some((v) => Math.abs(z - v) < 2.15))
        return false
      return !obstacles.some(([a, b, c, d]) => x > a && x < b && z > c && z < d)
    },
  }
}
