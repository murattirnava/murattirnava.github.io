import * as T from 'three'
import { makeResort } from './resort.js'
import { scenery } from './water.js'
import { clamp } from './engine.js'

const spots = [
  { x: -14.2, z: 16.9, yaw: -0.596, pitch: 0.12, title: 'Havuz terası', icon: 'Waves', act: 'pool' },
  { x: 1.45, z: -4.16, yaw: 0.17, pitch: 0.115, title: 'Lobi', icon: 'ConciergeBell', act: 'lobby' },
  { x: 12.94, z: 17.69, yaw: 0.635, pitch: 0.025, title: 'Havuz başı', icon: 'Waves', act: 'pool' },
  { x: 18.48, z: 1.67, yaw: -2.37, pitch: -0.07, title: 'Teras restoran', icon: 'Utensils', act: 'food' },
  { x: -10.39, z: -6.42, yaw: -0.145, pitch: -0.09, title: 'Deniz süiti', icon: 'BedDouble', act: 'rates' },
  { x: 0.04, z: 34.7, yaw: 0, pitch: 0.11, title: 'İskele', icon: 'Anchor', act: 'deal' },
  { x: 0, z: 0, yaw: 0.48, pitch: -0.42, title: 'Havadan bakış', icon: 'Camera', act: 'spots' },
]
const hiding = [
  [-1, 30, 'İskelenin ucunda'],
  [0.9, -9.31, 'Lobideki bankonun önünde'],
  [23.23, 6.07, 'Teras restoranın ortasında'],
  [-10.22, -9.16, 'Süitte, yatağın yanında'],
  [-13.95, 10, 'Havuzun batısında'],
  [7.55, 1.96, 'Güneş şemsiyelerinin arkasında'],
]
const services = [
  ['Kahvaltı tepsisi', 'Restoran', 'Süit', 18.98, 2.48, -10.39, -6.42],
  ['Karşılama çiçekleri', 'Lobi', 'İskele', 1.45, -4.16, 0, 34.7],
  ['Soğuk limonata', 'Restoran', 'Havuz', 18.98, 2.48, 12.94, 17.69],
  ['Oda kartı', 'Lobi', 'Süit', 1.45, -4.16, -10.39, -6.42],
  ['Piknik sepeti', 'Restoran', 'İskele', 18.98, 2.48, 0, 34.7],
  ['Unutulan gözlük', 'Süit', 'Lobi', -10.39, -6.42, 1.45, -4.16],
]
function makeKey(scene) {
  const group = new T.Group(),
    material = new T.MeshStandardMaterial({
      color: 0xffc140,
      emissive: 0xe29219,
      emissiveIntensity: 0.64,
      metalness: 0.25,
      roughness: 0.32,
    })
  const ring = new T.Mesh(new T.TorusGeometry(0.13, 0.034, 8, 24), material)
  group.add(ring)
  for (const [x, y, w, h] of [
    [0, -0.29, 0.06, 0.38],
    [0.066, -0.45, 0.12, 0.056],
    [0.049, -0.355, 0.09, 0.05],
  ]) {
    const bar = new T.Mesh(new T.BoxGeometry(w, h, 0.061), material)
    bar.position.set(x, y, 0)
    group.add(bar)
  }
  group.rotation.z = -0.68
  scene.add(group)
  return group
}
// Articulated figures share one instance buffer, including shoes and shadows.
function guests(scene) {
  const mesh = new T.InstancedMesh(new T.SphereGeometry(1, 9, 7), new T.MeshLambertMaterial(), 430)
  mesh.frustumCulled = false
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(mesh)
  const colors = [0xa84c34, 0xffead0, 0xaec3b1, 0x164154, 0x205d72, 0xc77f52, 0xffdeb2, 0xa3aac0]
  const palette = new Map(),
    basis = new T.Matrix4(),
    tmp = new T.Object3D()
  let index = 0
  function part(color, x, y, z, w, h, d, angle = 0) {
    if (!palette.has(color)) palette.set(color, new T.Color(color))
    tmp.position.set(x, y, z)
    tmp.rotation.set(angle, 0, 0)
    tmp.scale.set(w, h, d)
    tmp.updateMatrix()
    mesh.setMatrixAt(index, tmp.matrix.premultiply(basis))
    mesh.setColorAt(index++, palette.get(color))
  }
  return (t, count, cam) => {
    index = 0
    for (let i = 0; i < count; i++) {
      const desk = i === 0
      const lane = i % 4
      const length = [11, 26, 17, 15][lane],
        period = length * 2 + 3.2
      const phase = (t * (0.86 + (i % 3) * 0.093) + i * 13.25) % period
      const u = phase % (period / 2),
        sign = phase < period / 2 ? 1 : -1
      const pos = sign * (Math.min(length, u) - length / 2)
      const x = desk ? 1.5 : lane === 0 ? -0.48 : lane === 1 ? pos : lane === 2 ? 14.16 : pos
      const z = desk ? -12.48 : lane === 0 ? -3.8 + pos : lane === 1 ? 1.78 : lane === 2 ? 8.71 + pos : 17.46
      if (Math.hypot(x - cam.position.x, z - cam.position.z) < 1.17) continue
      const yaw = desk
        ? 0
        : (lane % 2 === 0 ? 0 : Math.PI / 2) +
          (sign === 1 ? 0 : Math.PI) +
          Math.PI * clamp((u - length) / 1.6, 0, 1)
      const moving = u < length && !desk,
        phaseLeg = Math.sin(t * 5.3 + i) * 0.51 * (moving ? 1 : 0)
      const skin = [0xe6b18a, 0xb57650, 0xecc3a2, 0x975e3c][i % 4],
        shirt = desk ? 0x243846 : colors[i % 8],
        pants = i % 2 ? 0xe7d9bf : 0x344854
      basis.makeRotationY(yaw)
      basis.setPosition(x, 0.012 + Math.abs(phaseLeg) * 0.044, z)
      part(shirt, 0, 1.112, 0, 0.207, 0.336, 0.139)
      part(pants, 0, 0.84, 0, 0.19, 0.147, 0.133)
      part(0xb28566, 0, 1.548, 0.136, 0.022, 0.032, 0.02)
      for (const side of [-1, 1]) {
        part(0x262123, side * 0.047, 1.59, 0.122, 0.012, 0.011, 0.01)
        part(0x53372a, side * 0.047, 1.619, 0.115, 0.022, 0.005, 0.007)
        part(skin, side * 0.114, 1.568, 0.002, 0.021, 0.037, 0.026)
      }
      part(0x7e4135, 0, 1.505, 0.124, 0.029, 0.006, 0.01)
      part(skin, 0, 1.41, 0, 0.073, 0.127, 0.076)
      part(skin, 0, 1.569, 0, 0.12, 0.167, 0.137)
      part(i % 3 ? 0x382a23 : 0x835731, 0, 1.644, -0.036, 0.132, 0.115, 0.131)
      if (i % 2) part(0x372821, 0, 1.56, -0.112, 0.112, 0.15, 0.09)
      else if (!desk) part(0xe2bb7c, 0, 1.674, 0, 0.214, 0.026, 0.215)
      for (const side of [-1, 1]) {
        let a = side * phaseLeg,
          b = a + (a < 0 ? -0.33 : 0) * (moving ? 1 : 0)
        const kneeZ = Math.sin(a) * 0.397,
          kneeY = 0.81 - Math.cos(a) * 0.397
        part(pants, side * 0.099, (0.81 + kneeY) / 2, kneeZ / 2, 0.089, 0.257, 0.092, -a)
        part(
          skin,
          side * 0.101,
          kneeY - Math.cos(b) * 0.182,
          kneeZ + Math.sin(b) * 0.182,
          0.058,
          0.224,
          0.061,
          -b,
        )
        part(
          0x574330,
          side * 0.101,
          kneeY - Math.cos(b) * 0.362,
          kneeZ + Math.sin(b) * 0.362 + 0.047,
          0.071,
          0.055,
          0.137,
          -b * 0.65,
        )
        part(shirt, side * 0.218, 1.177, -Math.sin(a) * 0.126, 0.073, 0.194, 0.076, a)
        part(skin, side * 0.223, 1.31 - 0.44 * Math.cos(a), -0.44 * Math.sin(a), 0.051, 0.208, 0.056, a)
      }
    }
    mesh.count = index
    mesh.instanceMatrix.needsUpdate = true
    mesh.instanceColor.needsUpdate = true
  }
}
export function createWorld(canvas, opts) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(66, 1, 0.055, 520)
  cam.rotation.order = 'YXZ'
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  const skyLight = new T.HemisphereLight(0xfff5e7, 0xb2c6db, 1.82),
    sun = new T.DirectionalLight(0xffeac6, 2.35)
  sun.position.set(-46, 37, 29)
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { left: -37, right: 37, top: 29, bottom: -29, near: 0.5, far: 128 })
  sun.shadow.mapSize.setScalar(opts.quality ? 2048 : 1024)
  sun.shadow.normalBias = 0.029
  sun.shadow.bias = -0.00023
  scene.fog = new T.FogExp2(0xffecdc, 0.0071)
  scene.add(skyLight, sun)
  const lights = []
  for (const [x, y, z] of [
    [0, 3.5, -9],
    [23, 3, 6],
    [-9.7, 2.15, -10],
    [-11, 2.5, 2],
    [9, 3, 1],
  ]) {
    const l = new T.PointLight(0xffb25e, 0, 14, 1.48)
    l.position.set(x, y, z)
    scene.add(l)
    lights.push(l)
  }
  let ready = false
  const atlas = new T.TextureLoader().load(
    'assets/materials.webp',
    () => {
      ready = true
      dirty = true
    },
    undefined,
    () => {
      ready = true
      dirty = true
    },
  )
  atlas.colorSpace = T.SRGBColorSpace
  atlas.anisotropy = 4
  const resort = makeResort(scene, atlas),
    water = scenery(scene, atlas),
    key = makeKey(scene),
    tourists = guests(scene)
  const marker = new T.Group(),
    gold = new T.MeshBasicMaterial({ color: 0xffcf69 })
  const circle = new T.Mesh(new T.TorusGeometry(0.47, 0.026, 6, 36), gold)
  circle.rotation.x = Math.PI / 2
  const arrow = new T.Mesh(new T.ConeGeometry(0.13, 0.34, 8), gold)
  arrow.rotation.x = Math.PI
  arrow.position.y = 1.16
  marker.add(circle, arrow)
  scene.add(marker)
  let order,
    high = opts.quality,
    s,
    guestsNow = 1,
    rain = false,
    lastLocation = '',
    t = 0,
    move = [0, 0],
    held = new Set(),
    pointer = null,
    yaw = 0,
    pitch = 0,
    step = 0,
    fly = false
  let prevDraw = -1,
    prevMirror = -1,
    dirty = true,
    hide = hiding[0]
  const moon = new T.Color(0x738cca),
    warm = new T.Color(0xffeac6),
    fogDay = new T.Color(0xffecdc),
    fogNight = new T.Color(0x172946)
  function resize() {
    const w = innerWidth,
      h = innerHeight
    cam.aspect = w / h
    cam.fov = w / h < 0.9 ? 77 : 63
    cam.updateProjectionMatrix()
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, high ? 1.58 : 1.1, Math.sqrt((high ? 2350000 : 1080000) / (w * h))),
    )
    renderer.setSize(w, h, false)
    dirty = true
  }
  window.addEventListener('resize', () => {
    if (!canvas.hidden) resize()
  })
  function quality(level) {
    high = level
    const size = high ? 2048 : 1024
    if (sun.shadow.mapSize.x !== size) {
      sun.shadow.map?.dispose()
      sun.shadow.map = null
      sun.shadow.mapSize.setScalar(size)
      renderer.shadowMap.needsUpdate = true
    }
    resize()
  }
  function stop() {
    held.clear()
    move = [0, 0]
    pointer = null
  }
  addEventListener('blur', stop)
  addEventListener('keydown', (e) => {
    if (canvas.hidden || !document.getElementById('overlay').hidden) return
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      held.add(e.code)
      e.preventDefault()
    }
  })
  addEventListener('keyup', (e) => held.delete(e.code))
  canvas.onpointerdown = (e) => {
    pointer = [e.clientX, e.clientY, e.pointerId]
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (!pointer || pointer[2] !== e.pointerId) return
    yaw -= (e.clientX - pointer[0]) * 0.005
    pitch = clamp(pitch - (e.clientY - pointer[1]) * 0.0045, fly ? -1.29 : -1.27, fly ? -0.12 : 1.3)
    pointer = [e.clientX, e.clientY, e.pointerId]
    dirty = true
  }
  canvas.onlostpointercapture = () => {
    pointer = null
  }
  function spot(i) {
    const loc = spots[i] || spots[0]
    stop()
    fly = i === 6
    yaw = loc.yaw
    pitch = loc.pitch
    cam.position.set(loc.x, 1.64, loc.z)
    cam.rotation.set(pitch, yaw, 0)
    dirty = true
  }
  function update(state, q) {
    s = state
    rain = q.m.rain
    guestsNow = 1 + Math.round(q.occ * 10)
    hide = hiding[(s.day - 1) % hiding.length]
    key.visible = s.found !== s.day
    key.position.set(hide[0], 1.12, hide[1])
    order = services[(s.day - 1) % services.length]
    marker.visible = !key.visible && s.served !== s.day
    const slot = s.picked === s.day ? 5 : 3
    marker.position.set(order[slot], 0.12, order[slot + 1])
    const version = s.level.join('-')
    if (resort.last !== version) {
      resort.update(s)
      resort.last = version
      renderer.shadowMap.needsUpdate = true
    }
    dirty = true
  }
  function nearest() {
    const { x, z } = cam.position
    if (fly) return spots[6]
    if (key.visible && Math.hypot(x - hide[0], z - hide[1]) < 2.7)
      return { act: 'key', title: 'Anahtarı al', icon: 'KeyRound' }
    if (marker.visible && Math.hypot(x - marker.position.x, z - marker.position.z) < 2.16) {
      return s.picked === s.day
        ? { act: 'deliver', title: 'Teslim et', icon: 'Gift' }
        : { act: 'pickup', title: 'Teslim al', icon: 'ConciergeBell' }
    }
    if (z > 19) return spots[5]
    if (x > 16 && z > 0) return spots[3]
    if (z < 0.8 && Math.abs(x) > 7) return spots[4]
    if (z < 2.4) return spots[1]
    return spots[2]
  }
  const press = (a, b) => Number(held.has(a) || held.has(b))
  function frame(dt, now, minute, paused, reduce) {
    if (!s || !ready) return
    if (paused && !dirty) return
    dt = Math.min(0.085, dt)
    const x = move[0] + press('KeyD', 'ArrowRight') - press('KeyA', 'ArrowLeft')
    const z = move[1] + press('KeyS', 'ArrowDown') - press('KeyW', 'ArrowUp')
    const mag = Math.hypot(x, z)
    if (!paused) {
      t += dt
      if (fly) {
        yaw += dt * (x * 0.68 + (reduce || pointer ? 0 : 0.027))
        pitch = clamp(pitch + dt * z * 0.5, -1.29, -0.12)
        cam.position.set(
          Math.sin(yaw) * Math.cos(pitch) * 57,
          4 - Math.sin(pitch) * 57,
          Math.cos(yaw) * Math.cos(pitch) * 57 + 3,
        )
        dirty = true
      } else if (mag) {
        const d = (dt * 4.42) / Math.max(1, mag)
        const dx = (Math.cos(yaw) * x + Math.sin(yaw) * z) * d,
          dz = (Math.cos(yaw) * z - Math.sin(yaw) * x) * d
        const p = cam.position
        if (resort.canWalk(p.x + dx, p.z, s)) p.x += dx
        if (resort.canWalk(p.x, p.z + dz, s)) p.z += dz
        step += dt * 9
        cam.position.y = 1.64 + (reduce ? 0 : Math.sin(step) * 0.018)
        dirty = true
      }
    }
    if (!dirty && now - prevDraw < (reduce ? 90 : high ? 28 : 41)) return
    const night = clamp((minute - 1020) / 198, 0, 1)
    skyLight.intensity = 1.7 - night * 1.14
    skyLight.color.copy(warm).lerp(moon, night)
    sun.color.copy(warm).lerp(moon, night)
    sun.intensity = (rain ? 1.38 : 2.22) * (1 - night * 0.81)
    scene.fog.color.copy(fogDay).lerp(fogNight, night)
    lights.forEach((light, i) => (light.intensity = (i === 0 || i === 2 ? 5 : 0.15) + night * 28))
    cam.rotation.set(pitch, yaw, 0)
    arrow.position.y = 0.91 + 0.105 * Math.sin(t * 2.85)
    const loc = nearest()
    const guide = document.getElementById('guideArrow')
    if (guide) {
      const p = (key.visible ? key : marker).position
      const dx = p.x - cam.position.x,
        dz = p.z - cam.position.z
      guide.style.transform = 'rotate(' + (Math.atan2(dx, -dz) + yaw) + 'rad)'
      const dist = Math.round(Math.hypot(dx, dz)) + ' m',
        el = document.getElementById('distance')
      if (el.textContent !== dist) el.textContent = dist
    }
    if (lastLocation !== loc.act) {
      opts.moveButton(loc)
      lastLocation = loc.act
    }
    resort.tint(night)
    key.rotation.y = t * 1.65
    key.position.y = 1.19 + Math.sin(t * 2.1) * 0.08
    tourists(t, guestsNow, cam)
    const refresh = dirty || now - prevMirror > (high ? 150 : 350)
    if (refresh) prevMirror = now
    water(reduce ? 0 : t, night, rain, refresh)
    renderer.render(scene, cam)
    dirty = false
    prevDraw = now
  }
  return {
    resize,
    quality,
    spot,
    spots,
    nearest,
    update,
    frame,
    stop,
    joy: (x, z) => (move = [x, z]),
    clue: () => hide[2],
    order: () => order,
  }
}
