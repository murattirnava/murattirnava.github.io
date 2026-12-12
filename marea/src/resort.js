import * as T from 'three'
import { rand } from './engine.js'
const pi = Math.PI,
  tau = pi * 2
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
  g.fillText(text, 512, 153, 980)
  const tx = new T.CanvasTexture(c)
  tx.colorSpace = T.SRGBColorSpace
  const panel = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false }),
  )
  panel.position.set(x, y, z)
  scene.add(panel)
}
export function makeResort(scene, atlas, property, print) {
  const kind = property ? Math.floor(property.id / 10) : -1,
    city = property ? property.id % 10 : -1
  const name = property ? property.name.toLocaleUpperCase('tr') : 'M A R E A'
  const [accent, teak, bronze, stone, ivory] = [
    [0x165862, 0xac7045, 0x3e2c21, 0xe0c8a0, 0xefe4d1],
    [0x718472, 0x91724c, 0x3c463c, 0xe0cfb2, 0xf4ebdb],
    [0x367bb1, 0xb28d62, 0x20476a, 0xede0c3, 0xfffaf1],
    [0x217682, 0x85533d, 0x25282a, 0xb89e80, 0xe0d2bf],
    [0x417e70, 0x885738, 0x39372c, 0xc9b294, 0xf5ebd6],
    [0x61a3ae, 0xb98862, 0x425957, 0xeed9c0, 0xfffbf2],
    [0x20568e, 0xa37951, 0x213d58, 0xeedfcf, 0xfffbf2],
    [0x355e49, 0x884e31, 0x3b3024, 0xc1a587, 0xf3e4cd],
    [0x934b3e, 0x8e4936, 0x462f2a, 0xc78e72, 0xeed7b8],
    [0x993f3c, 0x814330, 0x35291e, 0xe8c394, 0xf5dfc7],
  ][city] || [0x688b8e, 0x955b35, 0x4c3327, 0xdac7a9, 0xeee2cb]
  const cream = 0xfff7e8,
    brass = kind === 2 ? 0xe4b354 : 0xd1a260,
    black = 0x293436
  const floors = kind === 0 ? 2 : kind === 3 ? 5 + (city % 2) : 3,
    rise = (floors - 3) * 3.52,
    roof = 11.285 + rise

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
    art = print || sample(1, 2)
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

  let id = property ? (property.id + 1) * 12289 : 0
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
    arch: new T.TorusGeometry(1, 0.088, 8, 32, pi),
    dome: new T.SphereGeometry(0.5, 24, 12, 0, tau, 0, pi / 2),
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
  lettering(scene, name, 5.3, 0.95, 0, 7.14, -3.31)
  for (let i = 0; i < 42; i++) wood(-7.2 + i * 0.35, 7.38, -9, 0.12, 0.23, 10.35, teak)
  for (const side of [-1, 1]) {
    // Side doors connect reception to the suite and the east gallery.
    for (const [z, d] of [
      [-11.25, 7.5],
      [-4.35, 1.5],
    ]) {
      box(side * 7, 3.63, z, 0.42, 7.3, d, ivory, 'stone')
      stop(side * 7, z, 0.42, d)
    }
    box(side * 7, 4.95, -6.3, 0.42, 4.66, 2.4, ivory, 'stone')
    wood(side * 7, 2.59, -6.3, 0.54, 0.17, 2.42, teak)
    for (const z of [-7.46, -5.14]) wood(side * 7, 1.3, z, 0.52, 2.6, 0.13, bronze)
    wood(side * 5.65, 2.8, -4.11, 2.7, 0.55, 0.23, bronze)
    lettering(scene, side === 1 ? 'S P A   →' : '←   S Ü İ T', 2.4, 0.48, side * 5.65, 2.8, -3.98)
    for (let i = 0; i < 8; i++) wood(side * (4.44 + 0.34 * i), 3.43, -3.82, 0.14, 6.86, 0.64, bronze)
    stop(side * 5.7, -3.82, 2.8, 0.64)
    wood(side * 3.77, 2.5, -3.73, 0.18, 5, 0.18, bronze)
    stop(side * 3.77, -3.73, 0.18, 0.18)
    box(side * 4.95, 0.36, -8.55, 1.38, 0.56, 3.5, 0xd8c1a4)
    box(side * 5.49, 0.74, -8.55, 0.36, 0.92, 3.5, ivory)
    stop(side * 4.95, -8.55, 1.4, 3.6)
    for (let i = 0; i < 3; i++)
      box(side * 4.98, 0.86, -9.58 + i, 0.34, 0.59, 0.79, i === 1 ? accent : cream, 'solid', 0, 0, side * -0.16)
    cyl(side * 3.3, 0.29, -8.55, 1.32, 0.08, teak, 'wood', 'disc')
    cyl(side * 3.3, 0.14, -8.55, 0.23, 0.29, bronze)
    stop(side * 3.3, -8.55, 1.2, 1.2)
  }
  wood(0, 3.45, -13.8, 9.8, 6.8, 0.25, bronze)
  for (let i = -23; i <= 23; i++) wood(0.21 * i, 3.48, -13.6, 0.06, 6.8, 0.17, teak)
  lettering(scene, name, 5, 1, 0, 3.25, -13.45)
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
    box(x, y + 0.786, z + 0.7, 2.66, 0.07, 0.72, accent, 'rug')
    for (const k of [-1, 1]) {
      obj('ell', 'solid', 0xfff5df, x + 0.59 * k, y + 0.88, z - 1, 1.06, 0.38, 0.74, 0.27)
      wood(x + 1.65 * k, y + 0.37, z - 1.04, 0.54, 0.64, 0.63, teak)
      cyl(x + 1.65 * k, y + 0.9, z - 1.04, 0.07, 0.48, brass)
      cyl(x + 1.65 * k, y + 1.2, z - 1.04, 0.42, 0.34, 0xffdfae, 'light', 'taper')
    }
  }
  function wing(x, level, suite = false, gallery = false) {
    const y = level * 3.52
    box(x, y + 1.76, -13.94, 5.2, 3.52, 0.34, ivory)
    if (!suite && !gallery) box(x, y + 1.76, -9.17, 5.15, 3.52, 9.4, 0xc8ac8e)
    if (suite) {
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
      // Each hotel displays its own coastal print above the bed.
      if (kind === 0) {
        for (let n = -2; n <= 2; n++) wood(x, 3.24, -9.57 + 1.69 * n, 4.7, 0.23, 0.19, teak)
        for (const sign of [-1, 1]) {
          for (let k = 0; k < 8; k++) wood(x + sign * 1.59, 1.55 + k * 0.15, -13.43, 0.66, 0.115, 0.08, accent)
          wood(x + sign * 1.59, 2.105, -13.38, 0.06, 1.27, 0.06, bronze)
        }
      } else if (kind === 1) {
        for (const sign of [-1, 1]) {
          const dx = x + sign * 1.68
          obj('disc', 'solid', brass, dx, 2.15, -13.42, 0.89, 0.06, 0.89, pi / 2)
          obj('disc', 'pane', accent, dx, 2.15, -13.38, 0.77, 0.05, 0.77, pi / 2)
          for (let n = 0; n < 8; n++)
            obj(
              'ell',
              'light',
              cream,
              dx + 0.41 * Math.cos((n * pi) / 4),
              2.15 + 0.41 * Math.sin((n * pi) / 4),
              -13.38,
              0.04,
              0.04,
              0.04,
            )
          wood(x + sign * 1.97, 3.18, -9.1, 0.12, 0.17, 8.84, teak)
        }
      } else if (kind === 2) {
        for (const sign of [-1, 1]) {
          const dx = x + sign * 1.36
          wood(dx, 2.78, -12.05, 0.083, 0.12, 2.8, brass)
          wood(x, 2.78, -12.05 + sign * 1.34, 2.79, 0.12, 0.12, brass)
          for (const z of [-13.38, -10.72]) {
            cyl(dx, 1.41, z, 0.078, 2.82, brass)
            obj('ell', 'solid', brass, dx, 2.88, z, 0.159, 0.193, 0.159)
            for (let j = 0; j < 4; j++)
              obj(
                'ell',
                'cloth',
                ivory,
                dx + sign * 0.05,
                1.63,
                z + 0.074 * j - 0.105,
                0.16,
                2.51,
                0.128,
                0,
                0,
                sign * 0.03,
              )
          }
        }
        box(x, 2.82, -12.05, 2.67, 0.024, 2.65, ivory, 'rug')
      } else if (kind === 3) {
        for (const sign of [-1, 1]) {
          for (let n = 0; n < 5; n++)
            box(x + sign * (1.2 + n * 0.205), 1.68, -13.44, 0.194, 3.21, 0.24, accent, 'solid')
          box(x + sign * 1.145, 1.71, -13.29, 0.044, 3.24, 0.024, 0xffd29a, 'light')
          box(x + sign * 1.945, 3.29, -9.03, 0.041, 0.028, 8.24, 0xffdeaf, 'light')
        }
      }
      for (const d of [-1, 1]) {
        obj('ell', 'solid', ivory, x + 0.56 * d, 0.937, -12.86, 1.12, 0.42, 0.65, 0.28)
        obj('ell', 'solid', accent, x + 0.43 * d, 0.915, -12.56, 0.75, 0.36, 0.42, 0.22)
      }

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
      if (!suite && !gallery && a === 1)
        box(x, y + 1.68, -4.41, 4.6, 3.26, 0.058, 0xfffaff, rng() < 0.5 ? 'view1' : 'view2')
      for (let j = 0; j < (suite ? 5 : 1); j++)
        box(x + a * (2.12 - 0.135 * j), y + 1.59, -4.24 + Math.sin(j * 3) * 0.06, 0.14, 3.15, 0.23, ivory)
    }
    if (!suite && !gallery) wood(x, y + 1.65, -4.3, 0.115, 3.3, 0.19, bronze)
    wood(x, y + 3.17, -3.56, 4.82, 0.23, 2.75, teak)
    for (let i = 0; i < 6; i++) wood(x, y + 3.03, -4.2 + i * 0.38, 4.66, 0.1, 0.11, bronze)
    if (level) {
      box(x, y + 0.61, -2.28, 4.95, 0.94, 0.05, 0x99cbd2, 'glass')
      wood(x, y + 1.1, -2.28, 5.17, 0.075, 0.095, bronze)
      if (gallery) return
      cyl(x + 0.65, y + 0.49, -3.45, 0.86, 0.08, teak, 'wood')
      cyl(x + 0.65, y + 0.27, -3.45, 0.1, 0.46, black)
      box(x - 0.67, y + 0.36, -3.44, 0.73, 0.55, 0.72, ivory)
      box(x - 0.67, y + 0.79, -3.78, 0.73, 0.38, 0.13, ivory)
    }
  }
  for (const side of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const x = side * (9.65 + j * 5.17)
      const gallery = side === 1 && j < 3,
        suite = side === -1 && j === 0
      for (let k = 0; k < floors; k++)
        wing(x, k, suite && k === 0, (gallery && k === 0) || (side === -1 && j < 3 && k === 1))
      if (!suite && !gallery) stop(x, -8.28, 5.17, 12)
      else for (const d of [-1, 1]) stop(x + d * 2.36, -3.52, 0.47, 2.33)
      if (j !== 1)
        for (let k = 0; k < 65; k++) {
          const v = rng(),
            z = -2.14 + range(0, 0.32)
          obj(
            'ball',
            'solid',
            rng() < 0.36 ? 0x48672d : rng() < 0.5 ? 0xde216a : 0xb11b56,
            x + 1.89 + range(-0.92, 0.97) * (1 - v * 0.7),
            Math.min(roof - 0.15, 7.59) - 3.4 * v,
            z,
            range(0.17, 0.52),
            range(0.27, 0.63),
            0.34,
          )
        }
    }
    box(side * 17.39, rise + 10.86, -8.3, 20.9, 0.64, 12.15, stone)
    box(side * 17.39, rise + 11.22, -8.3, 20.96, 0.13, 12.24, cream)
  }
  for (let i = 1; i <= 3; i++) {
    stage = i
    wing(-30.3, i - 1)
    if (i === 1) stop(-30.3, -8.28, 5.17, 12)
  }
  stage = 0
  // East gallery is open from the lobby and the pool terrace. Keep all three bays connected.
  function eastGallery() {
    const frame = (x, label) => {
      for (const dx of [-1, 1]) {
        wood(x + dx * 1.68, 1.6, -4.41, 1.21, 3.26, 0.2, bronze)
        for (let k = -2; k <= 2; k++) wood(x + dx * 1.68 + k * 0.22, 1.6, -4.293, 0.068, 3.26, 0.08, teak)
        stop(x + dx * 1.78, -4.41, 1.42, 0.2)
        cyl(x + dx * 1.25, 1.73, -4.2, 0.104, 0.57, 0xffdb94, 'light')
      }
      wood(x, 2.86, -4.38, 2.26, 0.8, 0.28, bronze)
      lettering(scene, label, 2, 0.5, x, 2.85, -4.22)
    }
    // Open doorways along the gallery.
    for (const x of [12.24, 17.405]) {
      box(x, 1.74, -10.64, 0.22, 3.48, 6.26, ivory, 'stone')
      stop(x, -10.64, 0.22, 6.26)
      box(x, 1.74, -4.73, 0.22, 3.48, 0.9, ivory, 'stone')
      stop(x, -4.73, 0.22, 0.9)
      wood(x, 2.96, -6.35, 0.34, 0.95, 2.43, bronze)
      for (const z of [-7.5, -5.17]) wood(x, 1.4, z, 0.33, 2.8, 0.12, teak)
    }
    box(22.49, 1.75, -9.16, 0.23, 3.5, 9.4, stone, 'stone')
    stop(22.49, -9.16, 0.23, 9.4)
    for (let j = 0; j < 3; j++) {
      const x = 9.65 + 5.17 * j
      frame(x, ['M A S A J', 'S P A', 'S A L O N'][j])
      box(x, 0.025, -6.28, 5.17, 0.046, 1.81, accent, 'rug')
      for (const d of [-1, 1]) box(x, 0.051, -6.28 + d * 0.83, 5.17, 0.016, 0.03, brass)
      for (let k = -6; k <= 6; k++) wood(x + k * 0.388, 3.34, -9.11, 0.08, 0.11, 9.1, teak)
      for (const d of [-1, 1]) {
        cyl(x + d * 1.36, 3.13, -6.23, 0.028, 0.46, brass)
        cyl(x + d * 1.36, 2.89, -6.23, 0.36, 0.23, 0xffd596, 'light', 'disc')
      }
      box(x, 1.68, -13.68, 5.16, 3.37, 0.12, cream, j === 1 ? 'stone' : 'trim')
      box(x, 3.18, -13.5, 5.12, 0.035, 0.1, 0xffdfac, 'light')
    }
    function candle(x, y, z, h) {
      cyl(x, y + h / 2, z, 0.124, h, cream)
      obj('ell', 'light', 0xffb74b, x, y + h + 0.041, z, 0.032, 0.087, 0.032)
    }
    // Two treatment tables, rolled linen, oils and an illuminated shelf.
    for (let i = 0; i < 2; i++) {
      const x = 8.37 + 2.48 * i
      stop(x, -10.32, 1.22, 2.65)
      contact(x, -10.28, 2.4, 4.05)
      for (const side of [-1, 1]) wood(x, 0.37, -10.32 + side * 0.86, 0.77, 0.72, 0.13, teak)
      wood(x, 0.7, -10.32, 1.18, 0.15, 2.63, bronze)
      box(x, 0.86, -10.32, 1.19, 0.21, 2.65, cream)
      box(x, 0.985, -9.68, 1.21, 0.06, 0.83, accent, 'rug')
      obj('ell', 'solid', cream, x, 1.014, -11.25, 0.81, 0.27, 0.58)
      for (let k = 0; k < 3; k++)
        obj(
          'disc',
          'solid',
          ivory,
          x,
          1.104 + (k === 2 ? 0.143 : 0),
          -9.83 + [-0.096, 0.096, 0][k],
          0.18,
          0.61,
          0.18,
          0,
          0,
          pi / 2,
        )
    }
    for (let j = 0; j < 3; j++) {
      wood(9.69, 0.74 + j * 0.6, -13.35, 3.76, 0.073, 0.4, teak)
      for (let i = 0; i < 10; i++) {
        let x = 8.24 + i * 0.32
        const h = 0.15 + rng() * 0.16,
          y = 0.8 + j * 0.6
        if (i % 4 === 0) candle(x, y, -13.32, 0.16)
        else {
          cyl(x, y + h * 0.5, -13.32, 0.125, h, [bronze, accent, 0xaf783c][i % 3])
          cyl(x, y + h + 0.04, -13.32, 0.068, 0.078, brass)
        }
      }
    }
    // Marble hammam with a brass-edged mirror, heated stone, basins and lanterns.
    const cx = 14.82
    for (let j = 0; j < 3; j++)
      cyl(cx, 0.1 + j * 0.19, -10.11, 2.92 - 0.28 * j, 0.2, j === 1 ? brass : cream, 'stone', 'disc')
    stop(cx, -10.11, 2.64, 2.64)
    contact(cx, -10.11, 5.1, 5.1)
    obj('disc', 'solid', brass, cx, 1.93, -13.58, 2.36, 0.09, 2.36, pi / 2)
    obj('disc', 'solid', accent, cx, 1.93, -13.514, 2.26, 0.09, 2.26, pi / 2)
    lettering(scene, 'S P A', 1.5, 0.49, cx, 1.93, -13.41)
    for (const side of [-1, 1]) {
      const x = cx + side * 1.78
      cyl(x, 0.26, -12.92, 0.47, 0.52, stone, 'stone')
      cyl(x, 0.62, -12.92, 0.85, 0.35, cream, 'stone', 'pot')
      cyl(x, 0.8, -12.92, 0.72, 0.02, 0x54868a, 'pane', 'disc')
      cyl(x, 1.05, -13.4, 0.05, 0.54, brass)
      obj('cyl', 'solid', brass, x, 1.32, -13.16, 0.053, 0.54, 0.053, pi / 2)
      stop(x, -12.92, 0.86, 0.86)
      box(cx + side * 2.21, 0.33, -10.11, 0.54, 0.66, 4.14, ivory, 'stone')
      stop(cx + side * 2.21, -10.11, 0.54, 4.14)
      for (let b = 0; b < 8; b++) candle(cx + side * 2.21, 0.67, -11.85 + b * 0.5, 0.09 + rng() * 0.24)
    }
    for (let k = 0; k < 9; k++) {
      const a = (k * tau) / 9,
        x = cx + Math.cos(a) * 1.21,
        z = -10.11 + Math.sin(a) * 1.21,
        y = 2.58 + Math.sin(3 * a) * 0.25
      cyl(x, (3.42 + y) / 2, z, 0.022, 3.42 - y, brass)
      obj('ell', 'light', 0xffd293, x, y, z, 0.31, 0.46, 0.31)
      for (const l of [-1, 1]) cyl(x, y + 0.18 * l, z, 0.21, 0.075, brass)
    }
    // Sea lounge, custom book jackets, a tea service and a reading nook.
    for (let j = 0; j < 6; j++) {
      const y = 0.31 + j * 0.49
      wood(19.97, y, -13.35, 4.8, 0.057, 0.49, bronze)
      if (j < 5)
        for (let i = 0; i < 35; i++) {
          const x = 17.74 + i * 0.131,
            h = 0.25 + rng() * 0.17
          if (i % 11 === 2) {
            candle(x, y + 0.03, -13.28, 0.19)
            continue
          }
          wood(
            x,
            y + h / 2 + 0.03,
            -13.31,
            0.118,
            h,
            0.27,
            [accent, 0x7a4333, ivory, 0x304744, teak][Math.floor(rng() * 5)],
          )
          box(x, y + 0.08, -13.169, 0.107, 0.013, 0.01, brass)
        }
    }
    stop(19.97, -13.35, 4.8, 0.49)
    for (const side of [-1, 1]) {
      const x = 19.97 + side * 1.936
      contact(x, -10.29, 2.37, 4.7)
      wood(x, 0.24, -10.29, 0.95, 0.44, 3.16, bronze)
      box(x, 0.54, -10.29, 0.97, 0.24, 3.17, ivory)
      box(x + side * 0.44, 0.89, -10.29, 0.29, 0.78, 3.17, accent, 'solid', 0, 0, -side * 0.16)
      for (let k = 0; k < 3; k++)
        box(
          x + side * 0.16,
          0.93,
          -11.31 + k,
          0.31,
          0.57,
          0.69,
          k % 2 ? cream : stone,
          'rug',
          0,
          0,
          -side * 0.35,
        )
      stop(x, -10.29, 0.98, 3.16)
    }
    box(19.98, 0.024, -10.21, 3.8, 0.04, 4.3, ivory, 'rug')
    cyl(19.98, 0.31, -10.21, 0.28, 0.56, brass)
    cyl(19.98, 0.6, -10.21, 1.22, 0.083, teak, 'wood', 'disc')
    stop(19.98, -10.21, 1.13, 1.13)
    for (const side of [-1, 1]) {
      cyl(19.98 + side * 0.47, 0.66, -10.16, 0.305, 0.03, cream, 'solid', 'disc')
      cyl(19.98 + side * 0.47, 0.756, -10.16, 0.18, 0.17, cream, 'solid', 'pot')
      cyl(19.98 + side * 0.47, 0.842, -10.16, 0.149, 0.012, bronze)
    }
    for (let k = 0; k < 3; k++) candle(19.83 + k * 0.15, 0.643, -10.4, 0.12 + k * 0.061)
    cyl(19.98, 3, -10.21, 0.046, 1, brass)
    cyl(19.98, 2.49, -10.21, 1.35, 0.52, teak, 'wood', 'taper')
    cyl(19.98, 2.22, -10.21, 1.21, 0.023, 0xffdc97, 'light', 'disc')
  }
  eastGallery()

  // The first floor occupies three real bays above the west wing. The lift,
  // living room, bedroom and the sheltered balcony share a continuous floor.
  const upstairs = []
  function furnishLoft() {
    const y = 3.7
    function block(x, z, w, d) {
      upstairs.push([x - w / 2 - 0.2, x + w / 2 + 0.2, z - d / 2 - 0.2, z + d / 2 + 0.2])
    }
    function lift(x, y, z, label) {
      wood(x, y + 1.52, z, 1.98, 3.04, 0.16, bronze)
      for (const d of [-1, 1]) {
        box(x + 0.406 * d, y + 1.24, z + 0.11, 0.8, 2.48, 0.061, brass, 'solid')
        wood(x + 0.84 * d, y + 1.26, z + 0.16, 0.064, 2.57, 0.06, teak)
        box(x + 0.755 * d, y + 1.26, z + 0.16, 0.026, 2.41, 0.03, 0xffdfa2, 'light')
      }
      lettering(scene, label, 1.66, 0.34, x, y + 2.76, z + 0.095)
      box(x + 0.93, y + 1.16, z + 0.16, 0.084, 0.27, 0.05, 0x24292b, 'solid')
      obj('ell', 'light', 0xffd584, x + 0.93, y + 1.19, z + 0.195, 0.05, 0.05, 0.03)
    }
    lift(-5.84, 0, -13.77, '01  ↑  S Ü İ T')
    lift(-9.38, y, -13.55, '00  ↓  L O B İ')
    box(-14.82, y - 0.015, -8.12, 15.32, 0.03, 11.65, 0xfff6df, 'trim')
    for (const [x, z, d] of [
      [-22.42, -9.07, 9.43],
      [-7.11, -9.09, 9.43],
      [-17.41, -11.64, 4.34],
      [-17.41, -5.52, 2.31],
    ]) {
      box(x, y + 1.61, z, 0.19, 3.24, d, ivory, 'stone')
      block(x, z, 0.19, d)
    }
    wood(-17.41, y + 2.91, -8.08, 0.26, 0.55, 2.83, bronze)
    for (const z of [-9.49, -6.68]) wood(-17.41, y + 1.33, z, 0.26, 2.68, 0.15, teak)
    for (const x of [-9.65, -14.82, -19.99]) {
      for (const d of [-1, 1]) {
        const dx = x + 2.27 * d
        block(dx, -3.57, 0.57, 2.38)
        for (let k = 0; k < 6; k++)
          obj(
            'cyl',
            'solid',
            k % 2 ? cream : ivory,
            dx - d * 0.103 * k,
            y + 1.56,
            -4.61 + 0.043 * (k % 2),
            0.136,
            3.13,
            0.159,
          )
        block(x + 1.96 * d, -4.58, 0.75, 0.22)
        wood(x + d * 1.12, y + 1.58, -4.35, 0.07, 3.14, 0.12, bronze)
        box(x + d * 1.58, y + 1.58, -4.36, 0.87, 3.13, 0.025, 0xc5e6ee, 'glass')
        block(x + d * 1.62, -4.35, 1.09, 0.08)
      }
      for (const d of [-1, 1]) box(x + 2 * d, y + 3.14, -9.06, 0.047, 0.038, 8.35, 0xffd897, 'light')
      for (let b = 0; b < 6; b++) wood(x, y + 3.14, -13 + b * 0.47, 5.15, 0.143, 0.12, teak)
      wood(x, y + 0.03, -3.33, 4.23, 0.055, 1.83, teak)
      for (let n = 0; n < 11; n++)
        wood(x, y + 0.058, -4.1 + n * 0.151, 4.21, 0.022, 0.127, n % 2 ? teak : 0xac7a50)
    }
    // Writing table and a brass luggage trolley by the lift.
    wood(-8.09, y + 0.78, -8.11, 0.95, 0.12, 3.3, teak)
    for (const z of [-9.44, -6.8]) wood(-8.09, y + 0.4, z, 0.94, 0.79, 0.11, bronze)
    block(-8.09, -8.11, 1.01, 3.3)
    for (let k = 0; k < 4; k++)
      box(
        -8.14,
        y + 0.87 + 0.066 * k,
        -7.36,
        0.46,
        0.061,
        0.62,
        [accent, ivory, bronze, stone][k],
        'solid',
        0,
        0.12 * k,
      )
    cyl(-8.13, y + 1.19, -9.03, 0.049, 0.71, brass)
    cyl(-8.13, y + 1.53, -9.03, 0.62, 0.42, 0xffdea3, 'light', 'taper')
    wood(-11.24, y + 0.21, -12.54, 1.45, 0.087, 0.78, teak)
    for (const d of [-1, 1]) {
      cyl(-11.24 + 0.65 * d, y + 0.94, -12.54, 0.051, 1.44, brass)
      for (const e of [-1, 1])
        obj(
          'disc',
          'solid',
          black,
          -11.24 + 0.54 * d,
          y + 0.113,
          -12.54 + 0.24 * e,
          0.212,
          0.094,
          0.212,
          pi / 2,
        )
      box(-11.24 + 0.292 * d, y + 0.65, -12.54, 0.515, 0.78, 0.45, d < 0 ? accent : teak, 'solid')
      wood(-11.24 + 0.292 * d, y + 1.11, -12.54, 0.22, 0.083, 0.061, bronze)
    }
    obj('arch', 'solid', brass, -11.24, y + 1.66, -12.54, 0.65, 0.37, 0.32)
    block(-11.24, -12.54, 1.45, 0.78)
    // Lounge, framed local scene, coffee and chandelier.
    wood(-14.85, y + 1.54, -13.54, 4.62, 3.09, 0.13, bronze)
    box(-14.85, y + 1.85, -13.44, 2.8, 1.61, 0.095, 0xfffbf6, 'art')
    box(-14.82, y + 0.039, -10.75, 4.37, 0.06, 4.17, ivory, 'rug')
    wood(-14.82, y + 0.27, -12.36, 3.81, 0.43, 1.17, teak)
    box(-14.82, y + 0.74, -12.86, 3.91, 1.06, 0.28, ivory)
    for (let i = -1; i <= 1; i++) {
      box(-14.82 + i * 1.24, y + 0.56, -12.24, 1.22, 0.22, 1, cream)
      obj('ell', 'solid', i ? accent : stone, -14.82 + i * 1.29, y + 0.94, -12.57, 0.82, 0.75, 0.3, -0.28)
    }
    block(-14.82, -12.36, 3.89, 1.29)
    cyl(-14.82, y + 0.28, -10.37, 0.48, 0.44, bronze)
    cyl(-14.82, y + 0.55, -10.37, 1.59, 0.11, cream, 'stone', 'disc')
    block(-14.82, -10.37, 1.46, 1.46)
    contact(-14.82, -10.37, 3.2, 3.2, y + 0.073)
    for (let k = 0; k < 10; k++) {
      const a = (k * tau) / 10
      const x = -14.82 + 0.9 * Math.cos(a),
        z = -10.37 + 0.9 * Math.sin(a)
      cyl(x, y + 2.9, z, 0.011, 0.65, brass)
      obj('ell', 'light', 0xffce7f, x, y + 2.51, z, 0.186, 0.29, 0.186)
      obj(
        'ell',
        'solid',
        k % 3 === 1 ? 0xb7471d : 0xe2a139,
        -14.82 + 0.19 * Math.cos(a),
        y + 0.71,
        z * 0.22 - 8.09,
        0.145,
        0.16,
        0.15,
      )
    }
    for (const d of [-1, 1]) {
      cyl(-14.82 + 0.49 * d, y + 0.622, -10.04, 0.286, 0.03, ivory)
      cyl(-14.82 + 0.49 * d, y + 0.698, -10.04, 0.147, 0.13, cream, 'wall', 'pot')
      cyl(-14.82 + 0.49 * d, y + 0.765, -10.04, 0.125, 0.012, bronze)
    }
    // Private bedroom with padded headboard, bedside lamps and wrap-around view.
    const x = -19.99
    box(x, y + 0.048, -10.76, 4.44, 0.068, 4.69, ivory, 'rug')
    for (let k = -6; k <= 6; k++) box(x + k * 0.326, y + 1.21, -13.52, 0.315, 2.39, 0.22, accent, 'solid')
    box(x, y + 2.46, -13.5, 4.27, 0.064, 0.18, brass)
    bed(x, y, -11.96)
    block(x, -11.94, 3.94, 3.04)
    contact(x, -11.94, 4.63, 4.54, y + 0.09)
    for (const d of [-1, 1]) {
      obj('ell', 'solid', accent, x + d * 0.42, y + 0.96, -12.56, 0.74, 0.45, 0.43, 0.28)
      cyl(x + d * 1.59, y + 2.78, -13.02, 0.02, 0.89, brass)
      obj('ell', 'light', 0xffd9a4, x + d * 1.59, y + 2.23, -13.02, 0.33, 0.34, 0.33)
    }
    lettering(scene, name, 3.2, 0.58, x, y + 1.86, -13.38)
    // Balcony tea set.
    for (const x of [-9.65, -19.99]) {
      cyl(x, y + 0.5, -3.16, 0.68, 0.085, cream, 'stone', 'disc')
      cyl(x, y + 0.28, -3.16, 0.12, 0.48, teak)
      block(x, -3.16, 0.71, 0.71)
      for (const d of [-1, 1]) {
        box(x + d * 0.94, y + 0.31, -3.16, 0.61, 0.49, 0.64, stone)
        box(x + d * 1.21, y + 0.68, -3.16, 0.127, 0.46, 0.64, teak)
        block(x + d * 0.94, -3.16, 0.66, 0.65)
      }
    }
  }
  furnishLoft()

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
    box(x, 0.52, z + 0.71, 0.86, 0.06, 0.38, accent)
  }
  function shade(x, z) {
    cyl(x, 1.31, z, 0.055, 2.62, bronze)
    cyl(x, 2.57, z, 3.35, 0.53, kind < 0 || kind === 2 ? cream : accent, 'cloth', 'cone')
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
        box(
          x,
          kind === -1 ? 13.72 : roof + 0.28,
          -13.06 + level * 1.46,
          2.86,
          0.14,
          1.4,
          0x25465b,
          'solid',
          0.19,
        )
        for (let l = -2; l <= 2; l++)
          box(
            x + l * 0.56,
            kind === -1 ? 13.798 : roof + 0.358,
            -13.06 + level * 1.46,
            0.025,
            0.015,
            1.39,
            0x7598aa,
            'solid',
            0.19,
          )
      }
  }
  // Higher design levels add accent lights, ceiling trim and a foot bench.
  stage = 11
  for (const side of [-1, 1]) {
    wood(-9.65 + side * 1.74, 3.28, -9.05, 0.45, 0.19, 8.71, bronze)
    for (let j = 0; j < 6; j++)
      cyl(-9.65 + side * 1.74, 3.175, -12.56 + j * 1.34, 0.153, 0.02, 0xffd08d, 'light')
  }
  stage = 12
  wood(-9.65, 0.29, -10.47, 2.26, 0.36, 0.39, bronze)
  box(-9.65, 0.51, -10.47, 2.29, 0.17, 0.41, accent, 'rug')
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
  if (kind >= 0)
    for (const side of [-1, 1]) {
      const mid = side * 17.39
      for (let j = 0; j < 4; j++) {
        const x = side * (9.65 + j * 5.17)
        if (kind === 0) {
          // Low tiled roofs, individual shutters, and narrow cloth awnings.
          const tile = city === 6 || city === 2 ? 0xe9dbc2 : 0xa7492b
          for (const sign of [-1, 1]) {
            box(x, roof + 0.49, -5.13 + sign * 1.59, 5.34, 0.18, 3.42, tile, 'wall', 0.31 * sign)
            for (let n = -8; n <= 8; n++)
              box(
                x + n * 0.31,
                roof + 0.59,
                -5.13 + sign * 1.59,
                0.074,
                0.065,
                3.42,
                0xc58761,
                'wall',
                0.31 * sign,
              )
            for (let k = 0; k < 2; k++)
              for (let b = 0; b < 8; b++)
                wood(x + 2.17 * sign, 3.52 * k + 1.02 + b * 0.21, -2.24, 0.54, 0.17, 0.11, accent)
          }
          for (let k = 0; k < 2; k++) {
            box(x, 3.52 * k + 2.9, -1.91, 4.26, 0.1, 1.37, ivory, 'cloth', 0.33)
            for (let r = -4; r <= 4; r++)
              box(x + r * 0.46, 3.52 * k + 2.97, -1.91, 0.16, 0.06, 1.37, accent, 'cloth', 0.33)
          }
        } else if (kind === 1) {
          for (let k = 1; k <= floors; k++) {
            const y = k * 3.52
            obj('disc', 'wall', ivory, x, y, -2.17, 5.41, 0.31, 3.48)
            obj('disc', 'solid', accent, x, y - 0.11, -2.16, 5.42, 0.083, 3.5)
            obj('disc', 'glass', 0x71b3c8, x, y + 0.63, -2.17, 5.28, 0.98, 3.45)
            obj('disc', 'wood', teak, x, y + 1.12, -2.17, 5.31, 0.08, 3.5)
          }
          for (let k = -1; k <= 1; k += 2) wood(x + 2.27 * k, roof + 1.27, -3, 0.14, 2.54, 0.14, teak)
          for (let k = -5; k <= 5; k++) wood(x + k * 0.46, roof + 2.5, -4.32, 0.19, 0.15, 4.9, teak)
        } else if (kind === 2) {
          for (let k = 0; k < 3; k++) {
            const y = k * 3.52
            obj('arch', 'stone', cream, x, y + 1.87, -2.05, 2.31, 1.37, 3.12)
            for (const sign of [-1, 1]) {
              const xx = x + sign * 2.31
              cyl(xx, y + 0.97, -2.05, 0.39, 1.94, cream, 'stone')
              for (const yy of [0.16, 1.74]) cyl(xx, y + yy, -2.05, 0.51, 0.19, brass)
              if (k === 0) stop(xx, -2.05, 0.51, 0.51)
            }
          }
          if (j === 0 || j === 3) {
            cyl(x, roof + 0.64, -4.97, 4.67, 1.28, ivory, 'stone', 'disc')
            cyl(x, roof + 1.28, -4.97, 4.99, 0.19, brass, 'solid', 'disc')
            obj('dome', 'wall', accent, x, roof + 1.35, -4.97, 4.95, 4.3, 4.95)
            cyl(x, roof + 3.93, -4.97, 0.1, 1.13, brass)
            obj('ell', 'solid', brass, x, roof + 4.29, -4.97, 0.29, 0.44, 0.29)
          }
        } else {
          for (let k = 1; k <= floors; k++) {
            const depth = 1.05 + Math.cos(j * 1.5 + k * 0.71) * 0.56
            box(x, k * 3.52, -2.18, 5.18, 0.37, depth * 2, ivory)
            box(x, k * 3.52 + 0.62, -2.19 + depth, 5.17, 0.9, 0.048, 0x5794a1, 'glass')
            wood(x, k * 3.52 + 1.08, -2.19 + depth, 5.17, 0.058, 0.074, bronze)
          }
          for (let k = -1; k <= 1; k++) wood(x + 2.13 + 0.175 * k, roof * 0.5, -1.18, 0.13, roof, 0.46, accent)
          stop(x + 2.13, -1.18, 0.51, 0.46)
        }
      }
      if (kind === 2) {
        box(mid, roof + 0.21, -2.26, 21.26, 0.42, 0.46, cream)
        for (let i = 0; i < 28; i++) cyl(side * (7.48 + i * 0.73), roof + 0.72, -2.26, 0.15, 0.8, cream)
        box(mid, roof + 1.13, -2.26, 21.26, 0.14, 0.36, brass)
      }
      if (kind === 3 && side === 1) {
        for (let k = 0; k < 2; k++) {
          const y = 8.21 + k * 3.35
          box(0, y, -8.55, 15.45, 0.26, 10.6, cream)
          box(0, y + 1.62, -8.96, 14.6, 3.07, 9.26, 0x356169, 'pane')
          for (let p = -10; p <= 10; p++) wood(p * 0.69, y + 1.63, -4.25, 0.074, 3.08, 0.22, teak)
          box(0, y + 0.58, -3.29, 14.95, 0.99, 0.04, 0x6a9fa8, 'glass')
        }
        box(0, 14.89, -8.55, 15.45, 0.36, 10.6, cream)
      }
    }

  // Low walls, swings of the shoreline and shaded roof loggias
  for (const side of [-1, 1]) {
    if (kind === -1)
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
          -19.5 + range(-2, 2),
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
    for (const z of [-4.83, -11.68]) {
      if (side === -1 && z < -10) continue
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
    const x = kind === 1 && j < 4 ? [-14, -24, 12, 27][j] : range(-90, 90),
      z = kind === 1 && j < 4 ? range(27, 41) : range(58, 112)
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
  // The boardwalk and the deck have a non-convex outline. Treat the water on
  // each side of the pier as solid for both manual walking and route planning.
  obstacles.push([-40, -1.64, 19.22, 40], [1.64, 40, 19.22, 40])
  let ground = obstacles,
    upper = false
  const getBounds = () => (upper ? upstairs : ground)
  return {
    floor(on) {
      upper = on
    },
    update(s) {
      ground = obstacles.concat(
        [6, 11, 16].slice(0, s.level[2]).map((z) => [-23.15, -18.85, z - 2.15, z + 2.15]),
      )

      for (const [mesh, i] of additions)
        mesh.visible =
          i <= 3
            ? s.level[0] >= i
            : i <= 6
              ? s.level[2] >= i - 3
              : i <= 9
                ? s.level[5] >= i - 6
                : s.level[4] >= i - 9
    },
    tint(night) {
      mats.view1.emissiveIntensity = 0.33 + night * 0.74
      mats.view2.emissiveIntensity = 0.24 + night * 0.71
    },
    canWalk(x, z) {
      if (upper && (x < -22.12 || x > -7.42 || z < -13.22 || z > -2.56)) return false
      if (Math.abs(x) > 32.85 || z < -13.5 || z > 36.85) return false
      return !getBounds().some(([a, b, c, d]) => x > a && x < b && z > c && z < d)
    },
    // Clip a segment to each obstacle. Sampling points along it can miss a corner.
    visible(p, q) {
      const dx = q.x - p.x,
        dz = q.z - p.z
      return !getBounds().some(([a, b, c, d]) => {
        let start = 0,
          end = 1
        if (!dx) {
          if (p.x <= a || p.x >= b) return false
        } else {
          const l = (a - p.x) / dx,
            r = (b - p.x) / dx
          start = Math.max(start, Math.min(l, r))
          end = Math.min(end, Math.max(l, r))
          if (start >= end) return false
        }
        if (!dz) return p.z > c && p.z < d
        const top = (c - p.z) / dz,
          bottom = (d - p.z) / dz
        return Math.max(start, Math.min(top, bottom)) < Math.min(end, Math.max(top, bottom))
      })
    },
  }
}
