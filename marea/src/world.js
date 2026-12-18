import { profile, fit, measure } from './mobile.js'
import { gallery } from './gallery.js'
import { story } from './season.js'
import * as T from 'three'
import { makeResort } from './resort.js'
import { scenery } from './water.js'
import { navigatorFor } from './navigation.js'
import { clamp, properties } from './engine.js'

export const spots = [
  { x: -14.2, z: 16.9, yaw: -0.596, pitch: 0.12, title: 'Havuz terası', icon: 'Waves', act: 'pool' },
  { x: 1.45, z: -4.16, yaw: 0.205, pitch: 0.115, title: 'Lobi', icon: 'ConciergeBell', act: 'lobby' },
  { x: 12.94, z: 17.69, yaw: 0.635, pitch: 0.025, title: 'Havuz başı', icon: 'Waves', act: 'pool' },
  { x: 18.48, z: 1.67, yaw: -2.37, pitch: -0.07, title: 'Teras restoran', icon: 'Utensils', act: 'food' },
  { x: -10.39, z: -6.42, yaw: -0.145, pitch: -0.09, title: 'Deniz süiti', icon: 'BedDouble', act: 'rates' },
  { x: 0.04, z: 34.7, yaw: 0, pitch: 0.11, title: 'İskele', icon: 'Anchor', act: 'deal' },
  { x: 0, z: 0, yaw: 0.48, pitch: -0.42, title: 'Havadan bakış', icon: 'Camera', act: 'spots' },
  { x: 14.82, z: -6.14, yaw: 0, pitch: -0.078, title: 'Mermer spa', icon: 'Leaf', act: 'spa' },
  { x: 19.97, z: -6.18, yaw: 0, pitch: -0.09, title: 'Okuma salonu', icon: 'BookOpen', act: 'salon' },
  { x: 9.69, z: -6.19, yaw: 0, pitch: -0.105, title: 'Masaj odası', icon: 'Heart', act: 'spa' },
  {
    x: -9.49,
    z: -10.48,
    yaw: 1.96,
    pitch: -0.14,
    title: 'Asansör holü',
    icon: 'Layers',
    act: 'lift',
    upper: true,
  },
  {
    x: -19.99,
    z: -6.56,
    yaw: 0,
    pitch: -0.1,
    title: 'İmza süiti',
    icon: 'BedDouble',
    act: 'exclusive',
    upper: true,
  },
  {
    x: -14.82,
    z: -3.31,
    yaw: -2.58,
    pitch: -0.235,
    title: 'Manzara balkonu',
    icon: 'Sunset',
    act: 'exclusive',
    upper: true,
  },
  {
    x: -13.76,
    z: -6.65,
    yaw: 0.25,
    pitch: -0.07,
    title: 'Özel salon',
    icon: 'Armchair',
    act: 'exclusive',
    upper: true,
  },
  { x: -5.75, z: -11.1, yaw: 0, pitch: -0.07, title: 'Asansör', icon: 'Layers', act: 'lift' },
]
export const hiding = [
  [-1, 30, 'İskelenin ucunda'],
  [0.9, -9.31, 'Lobideki bankonun önünde'],
  [23.23, 6.07, 'Teras restoranın ortasında'],
  [-10.22, -9.16, 'Süitte, yatağın yanında'],
  [-13.95, 10, 'Havuzun batısında'],
  [7.55, 1.96, 'Güneş şemsiyelerinin arkasında'],
  [14.78, -8.15, 'Spada, mermer taşın yanında'],
  [19.9, -8.64, 'Okuma salonunda'],
  [9.58, -8.42, 'Masaj odasında'],
]
export const services = [
  ['Kahvaltı tepsisi', 'Restoran', 'Süit', 18.98, 2.48, -10.39, -6.42],
  ['Karşılama çiçekleri', 'Lobi', 'İskele', 1.45, -4.16, 0, 34.7],
  ['Soğuk limonata', 'Restoran', 'Havuz', 18.98, 2.48, 12.94, 17.69],
  ['Oda kartı', 'Lobi', 'Süit', 1.45, -4.16, -10.39, -6.42],
  ['Piknik sepeti', 'Restoran', 'İskele', 18.98, 2.48, 0, 34.7],
  ['Unutulan gözlük', 'Süit', 'Lobi', -10.39, -6.42, 1.45, -4.16],
  ['Sıcak havlu', 'Masaj odası', 'Spa', 9.67, -7.04, 14.82, -7.06],
  ['Bitki çayı', 'Okuma salonu', 'Süit', 19.98, -7.26, -10.39, -6.42],
  ['Misafir kitabı', 'Lobi', 'Okuma salonu', 1.45, -4.16, 19.98, -7.26],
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
export function guests(scene, itinerary, promenadeSize=0) {
  const mesh = new T.InstancedMesh(new T.SphereGeometry(1, promenadeSize?8:13, promenadeSize?6:10), new T.MeshLambertMaterial(), promenadeSize?48*promenadeSize:768)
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
  return (t, count, cam, visitor) => {
    index = 0
    for (let i = 0; i < count + (visitor ? 1 : 0); i++) {
      const vip = i === count,
        desk = i === 0,
        target = vip ? spots[visitor.spot] : null
      const lane = i % 4
      const length = [11, 26, 17, 15][lane],
        period = length * 2 + 3.2
      const phase = (t * (0.86 + (i % 3) * 0.093) + i * 13.25) % period
      const u = phase % (period / 2),
        sign = phase < period / 2 ? 1 : -1
      const pos = sign * (Math.min(length, u) - length / 2)
      const custom = itinerary?.(i, t)
      const x = custom
        ? custom.x
        : vip
          ? target.x - 1.82 * Math.sin(target.yaw)
          : desk
            ? 1.5
            : lane === 0
              ? -0.48
              : lane === 1
                ? pos
                : lane === 2
                  ? 14.16
                  : pos
      const z = custom
        ? custom.z
        : vip
          ? target.z - 1.82 * Math.cos(target.yaw)
          : desk
            ? -12.48
            : lane === 0
              ? -3.8 + pos
              : lane === 1
                ? 1.78
                : lane === 2
                  ? 8.71 + pos
                  : 17.46
      const distance=Math.hypot(x-cam.position.x,z-cam.position.z)
      if (distance<1.17 || (promenadeSize&&distance>78)) continue
      const yaw = custom
        ? custom.yaw
        : vip
          ? Math.atan2(cam.position.x - x, cam.position.z - z)
          : desk
            ? 0
            : (lane % 2 === 0 ? 0 : Math.PI / 2) +
              (sign === 1 ? 0 : Math.PI) +
              Math.PI * clamp((u - length) / 1.6, 0, 1)
      const moving = custom ? custom.moving : u < length && !desk && !vip,
        phaseLeg = Math.sin(t * 5.3 + i) * 0.51 * (moving ? 1 : 0)
      const identity = custom?.identity ?? (vip ? visitor.id : i)
      const skin = [0xe6b18a, 0xb57650, 0xecc3a2, 0x975e3c][identity % 4],
        shirt =
          custom?.uniform ??
          (vip ? [0x007d7d, 0xf7d190, 0xae5242, 0xffece0][visitor.id % 4] : desk ? 0x243846 : colors[i % 8]),
        pants = identity % 2 ? 0xe7d9bf : 0x344854
      basis.makeRotationY(yaw)
      basis.setPosition(
        x,
        (custom?.height ?? (target?.upper ? 3.7 : 0)) + 0.012 + Math.abs(phaseLeg) * 0.044,
        z,
      )
      if(custom?.shades){
        part(0x2f251e,0,1.595,.139,.08,.008,.008)
        for(const side of [-1,1])part(0x082636,side*.055,1.59,.134,.055,.034,.014)
      }
      if(custom?.staff){
        part(0xfff9ed,0,1.31,.09,.085,.082,.043)
        part(0x192d38,0,1.29,.135,.064,.025,.02)
      }
      part(shirt, 0, 1.112, 0, 0.203, 0.309, 0.139)
      part(shirt, 0, 1.295, 0, 0.238, 0.115, 0.118)
      part(shirt, 0, 0.951, 0, 0.192, 0.142, 0.136)
      part(0x493934, 0, 0.919, 0, 0.195, 0.028, 0.137)
      part(0xe9c388, 0, 0.919, 0.136, 0.028, 0.019, 0.007)
      part(0xfff6e6, 0, 1.367, 0.057, 0.112, 0.042, 0.07)
      for (let k = 0; k < 4; k++)
        part(0xf5deb3, 0, 1.29 - 0.09 * k, k === 0 ? 0.117 : 0.138, 0.008, 0.008, 0.006)
      if (vip) {
        part(0x453831, 0, 1.595, -0.04, 0.139, 0.16, 0.132)
        for (const side of [-1, 1]) {
          part(0x453831, side * 0.115, 1.55, -0.008, 0.023, 0.111, 0.076)
          if (identity % 2 === 0) part(0xe9b460, side * 0.128, 1.52, 0.033, 0.011, 0.021, 0.01)
          part(0xfffcf4, side * 0.044, 1.59, 0.123, 0.022, 0.012, 0.01)
        }
      }
      part(pants, 0, 0.84, 0, 0.19, 0.147, 0.133)
      part(skin, 0, 1.553, 0.135, 0.014, 0.025, 0.014)
      for (const side of [-1, 1]) {
        part(0x262123, side * 0.044, 1.59, 0.13, 0.012, 0.011, 0.01)
        part(0x53372a, side * 0.047, 1.619, 0.115, 0.022, 0.005, 0.007)
        part(skin, side * 0.114, 1.568, 0.002, 0.021, 0.037, 0.026)
      }
      part(0x7e4135, 0, 1.505, 0.124, 0.032, 0.007, 0.01)
      part(skin, 0, 1.41, 0, 0.073, 0.127, 0.076)
      part(skin, 0, 1.569, 0, 0.12, 0.167, 0.137)
      part(identity % 3 ? 0x382a23 : 0x835731, 0, 1.644, -0.036, 0.132, 0.115, 0.131)
      if(custom?.chef)part(0xfffdf6,0,1.71,0,.158,.071,.16)
      else if (identity % 2) part(0x372821, 0, 1.56, -0.112, 0.112, 0.15, 0.09)
      else if (!desk && !custom?.staff && !custom?.seated) part(0xe2bb7c, 0, 1.674, 0, 0.214, 0.026, 0.215)
      for (const side of [-1, 1]) {
        let a = custom?.seated ? Math.PI / 2 : side * phaseLeg,
          b = custom?.seated ? 0 : a + (a < 0 ? -0.33 : 0) * (moving ? 1 : 0)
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
        if (custom?.seated || custom?.serve) a = custom.seated ? -0.52 : -1.06
        part(shirt, side * 0.218, 1.177, -Math.sin(a) * 0.126, 0.073, 0.194, 0.076, a)
        part(skin, side * 0.223, 1.31 - 0.44 * Math.cos(a), -0.44 * Math.sin(a), 0.051, 0.208, 0.056, a)
      }
    }
    mesh.count = index
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }
}
export function createWorld(canvas, opts) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: profile.shadow > 0, powerPreference: profile.fps === 60 ? 'high-performance' : 'low-power' })
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(66, 1, 0.055, 520)
  cam.rotation.order = 'YXZ'
  renderer.shadowMap.enabled = !!profile.shadow
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  const skyLight = new T.HemisphereLight(0xfff5e7, 0xb2c6db, 1.82),
    sun = new T.DirectionalLight(0xffeac6, 2.35)
  sun.position.set(-46, 37, 29)
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { left: -37, right: 37, top: 29, bottom: -29, near: 0.5, far: 128 })
  sun.shadow.mapSize.setScalar(profile.shadow || 512)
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
    [14.82, 2.89, -9.88],
    [9.65, 2.5, -9.68],
    [19.98, 2.32, -10.21],
    [-14.85, 6.25, -10.36],
    [-19.99, 6.16, -10.73],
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
  const water = scenery(scene, atlas),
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
  const target = new T.Mesh(new T.RingGeometry(0.205, 0.264, 36), gold)
  target.rotation.x = -Math.PI / 2
  target.visible = false
  scene.add(target)
  let upper = false,
    baseY = 0
  let layer,
    resort,
    siteId,
    planner,
    route = [],
    destination,
    routeTitle = '',
    drag,
    manualLook = false,
    following = false,
    arrival = null
  let hang
  function build(id) {
    hang = null
    if (layer) {
      const garbage = new Set()
      layer.traverse((child) => {
        if (!child.isMesh) return
        if (child.isInstancedMesh) child.dispose()
        garbage.add(child.geometry)
        garbage.add(child.material)
        for (const key of ['map', 'emissiveMap']) {
          const tx = child.material[key]
          if (tx && tx !== atlas) garbage.add(tx)
        }
      })
      scene.remove(layer)
      for (const resource of garbage) resource.dispose()
    }
    layer = new T.Group()
    let print
    if (id >= 0) {
      print = new T.TextureLoader().load('assets/coast/' + (id % 10) + '.webp', () => {
        dirty = true
      })
      print.colorSpace = T.SRGBColorSpace
      print.repeat.set(0.489, 0.385)
      print.offset.set((Math.floor(id / 10) % 2) * 0.5 + 0.0055, (id >= 20 ? 0 : 0.5) + 0.0575)
      print.anisotropy = 4
    }
    resort = makeResort(layer, atlas, properties[id], print)
    siteId = id
    scene.add(layer)
    resort.floor(upper)
    planner = null
    cancelPath()
    renderer.shadowMap.needsUpdate = true
  }
  function cancelPath() {
    route = []
    destination = null
    routeTitle = ''
    following = false
    manualLook = false
    arrival = null
    target.visible = false
  }
  function destinationFor(i) {
    if (i === -1) {
      const point = key.visible ? key : marker.visible ? marker : null
      return point
        ? {
            x: point.position.x,
            z: point.position.z,
            title: key.visible ? 'Altın anahtar' : s.picked === s.day ? order[2] : order[1],
          }
        : null
    }
    return spots[i]
  }
  function navigate(i, point) {
    const dest = point || destinationFor(i)
    if (!dest) return
    if (fly) spot(0)
    if (!point && !!dest.upper !== upper) return
    stop()
    planner ??= navigatorFor(resort.canWalk, resort.visible)
    const steps = planner(cam.position, dest)
    if (!steps.length) {
      opts.toast('Uygun bir zemin seç.')
      return
    }
    // Stop within arm's reach, leaving the key or delivery marker in view.
    if (i === -1) {
      const end = steps.at(-1),
        prev = steps.at(-2) || cam.position
      const length = Math.hypot(prev.x - end.x, prev.z - end.z)
      if (length > 1.5 && Math.hypot(end.x - dest.x, end.z - dest.z) < 0.42) {
        steps[steps.length - 1] = {
          x: end.x + ((prev.x - end.x) * 1.33) / length,
          z: end.z + ((prev.z - end.z) * 1.33) / length,
        }
      }
    }
    route = steps
    destination = dest
    routeTitle = dest.title || 'Seçilen nokta'
    following = true
    const end = steps.at(-1)
    target.position.set(end.x, baseY + 0.095, end.z)
    target.visible = true
    renderPlan()
    dirty = true
  }
  const floorPlane = new T.Plane(new T.Vector3(0, 1, 0), 0),
    ray = new T.Raycaster()
  function walkTo(e) {
    if (fly || !drag || drag.id !== e.pointerId || drag.diff > 7) return
    const p = new T.Vector3()
    floorPlane.constant = -baseY
    ray.setFromCamera(new T.Vector2((2 * e.clientX) / innerWidth - 1, 1 - (2 * e.clientY) / innerHeight), cam)
    if (ray.ray.intersectPlane(floorPlane, p) && Math.abs(p.x) < 34 && p.z >= -14 && p.z < 38) {
      navigate(null, p)
    }
  }
  function steer(dt, reduce) {
    const p = cam.position,
      goal = route[0]
    if (!goal) return
    const dx = goal.x - p.x,
      dz = goal.z - p.z,
      d = Math.hypot(dx, dz)
    const desired = Math.atan2(-dx, -dz)
    const angle = Math.atan2(Math.sin(desired - yaw), Math.cos(desired - yaw))
    if (!manualLook && !reduce) {
      yaw += clamp(angle, -dt * 3.1, dt * 3.1)
      pitch += (-0.075 - pitch) * Math.min(1, dt * 4)
    }
    if (d > 0.05 && !manualLook && !reduce && Math.abs(angle) > 1.12) return
    const k = Math.min(1, (dt * 4.6) / Math.max(d, 0.001))
    const x = p.x + dx * k,
      z = p.z + dz * k
    if (!resort.canWalk(x, z)) {
      cancelPath()
      return
    }
    p.x = x
    p.z = z
    step += dt * 8.3
    p.y = baseY + 1.64 + (reduce ? 0 : Math.sin(step) * 0.013)
    if (k === 1) {
      route.shift()
      if (!route.length) {
        const face = !manualLook && destination.yaw != null ? destination : null
        p.y = baseY + 1.64
        cancelPath()
        if (face) {
          if (reduce) {
            yaw = face.yaw
            pitch = face.pitch
          } else arrival = face
        }
      }
    }
  }
  function renderPlan() {
    const dot = document.getElementById('here')
    if (!dot) return
    const p = cam.position
    dot.setAttribute('transform', 'translate(' + p.x + ' ' + p.z + ') rotate(' + (-yaw * 180) / Math.PI + ')')
    dot.style.display = fly ? 'none' : ''
    const trace = document.getElementById('trace')
    trace.setAttribute('points', following ? [p, ...route].map((v) => v.x + ',' + v.z).join(' ') : '')
    const nav = document.getElementById('nowWalking')
    if (nav) {
      nav.hidden = !following
      if (following) {
        const dist = route.reduce((sum, v, i) => {
          const u = route[i - 1] || p
          return sum + Math.hypot(u.x - v.x, u.z - v.z)
        }, 0)
        const label = routeTitle + ' · ' + Math.ceil(dist) + ' m'
        if (nav.firstElementChild.textContent !== label) nav.firstElementChild.textContent = label
      }
    }
  }

  let order,
    high = opts.quality,
    s,
    visitor = null,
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
  let sprint = false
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
    fit(renderer, w, h)
    dirty = true
  }
  window.addEventListener('resize', () => {
    if (!canvas.hidden) resize()
  })
  function quality(level) {
    high = level
    renderer.shadowMap.enabled = !!profile.shadow
    const size = profile.shadow || 512
    if (sun.shadow.mapSize.x !== size) {
      sun.shadow.map?.dispose()
      sun.shadow.map = null
      sun.shadow.mapSize.setScalar(size)
      renderer.shadowMap.needsUpdate = true
    }
    resize()
  }
  function stop() {
    cancelPath()
    drag = null
    held.clear()
    move = [0, 0]
    pointer = null
  }
  addEventListener('blur', stop)
  addEventListener('keydown', (e) => {
    if (canvas.hidden || !document.getElementById('overlay').hidden) return
    if (
      ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)
    ) {
      held.add(e.code)
      e.preventDefault()
    }
  })
  addEventListener('keyup', (e) => held.delete(e.code))
  canvas.onpointerdown = (e) => {
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId, diff: 0 }
    pointer = [e.clientX, e.clientY, e.pointerId]
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (!pointer || pointer[2] !== e.pointerId) return
    if (drag) {
      drag.diff = Math.max(drag.diff, Math.hypot(e.clientX - drag.x, e.clientY - drag.y))
      if (drag.diff > 7 && following) manualLook = true
    }
    yaw -= (e.clientX - pointer[0]) * 0.005
    pitch = clamp(pitch - (e.clientY - pointer[1]) * 0.0045, fly ? -1.29 : -1.27, fly ? -0.12 : 1.3)
    pointer = [e.clientX, e.clientY, e.pointerId]
    dirty = true
  }
  canvas.onpointerup = walkTo
  canvas.onlostpointercapture = () => {
    drag = null
    pointer = null
  }
  function spot(i) {
    const loc = i === 501 ? { x: -14.85, z: -7.64, yaw: 0, pitch: 0.058, upper: true } : spots[i] || spots[0]
    stop()
    prevMirror = -1
    fly = i === 6
    upper = Boolean(loc.upper)
    baseY = upper ? 3.7 : 0
    resort?.floor(upper)
    planner = null
    yaw = loc.yaw
    pitch = loc.pitch
    cam.position.set(loc.x, baseY + 1.64, loc.z)
    cam.rotation.set(pitch, yaw, 0)
    dirty = true
  }
  function update(state, q, id = -1, preview = false) {
    if (id !== siteId) build(id)
    s = state
    rain = q.m.rain
    visitor = !preview && id === -1 && !story(s).done ? story(s) : null
    guestsNow = 1 + Math.round(q.occ * 10)
    hide = hiding[(s.day - 1) % hiding.length]
    key.visible = !preview && s.found !== s.day
    key.position.set(hide[0], 1.12, hide[1])
    order = services[(s.day - 1) % services.length]
    marker.visible = !preview && !key.visible && s.served !== s.day
    const slot = s.picked === s.day ? 5 : 3
    marker.position.set(order[slot], 0.12, order[slot + 1])
    if (id === -1 && s.night?.keys && !hang)
      hang = gallery(layer, () => {
        dirty = true
      })
    hang?.(s.night?.keys)
    const version = s.level.join('-')
    if (resort.last !== version) {
      cancelPath()
      planner = null
      resort.update(s)
      if (!fly && !resort.canWalk(cam.position.x, cam.position.z)) spot(0)
      resort.last = version
      renderer.shadowMap.needsUpdate = true
    }
    dirty = true
  }
  function nearest() {
    const { x, z } = cam.position
    if (fly) return spots[6]
    if (upper) {
      if (z > -4.36) return spots[12]
      if (x < -17.4) return spots[11]
      if (x > -11.66 && z < -8.3) return spots[10]
      return spots[13]
    }
    if (x < -4.18 && x > -6.85 && z < -10.24) return spots[14]
    if (key.visible && Math.hypot(x - hide[0], z - hide[1]) < 2.7)
      return { act: 'key', title: 'Anahtarı al', icon: 'KeyRound' }
    if (marker.visible && Math.hypot(x - marker.position.x, z - marker.position.z) < 2.16) {
      return s.picked === s.day
        ? { act: 'deliver', title: 'Teslim et', icon: 'Gift' }
        : { act: 'pickup', title: 'Teslim al', icon: 'ConciergeBell' }
    }
    if (z < -0.3 && x > 7 && x < 22.6) return spots[x < 12.24 ? 9 : x < 17.4 ? 7 : 8]
    if (z > 19) return spots[5]
    if (x > 16 && z > 0) return spots[3]
    if (z < 0.8 && x < -7) return spots[4]
    if (z < 2.4) return spots[1]
    return spots[2]
  }
  const press = (a, b) => Number(held.has(a) || held.has(b))
  function frame(dt, now, minute, paused, reduce) {
    if (!s || !ready) return
    if (paused && !dirty) return
    dt = Math.min(0.13, dt)
    const x = move[0] + press('KeyD', 'ArrowRight') - press('KeyA', 'ArrowLeft')
    const z = move[1] + press('KeyS', 'ArrowDown') - press('KeyW', 'ArrowUp')
    const mag = Math.hypot(x, z)
    if (!paused) {
      t += dt
      if (arrival) {
        if (mag || pointer) arrival = null
        else {
          const a = Math.atan2(Math.sin(arrival.yaw - yaw), Math.cos(arrival.yaw - yaw))
          const k = 1 - Math.exp(-dt * 7)
          yaw += a * k
          pitch += (arrival.pitch - pitch) * k
          if (Math.abs(a) + Math.abs(arrival.pitch - pitch) < 0.003) arrival = null
          dirty = true
        }
      }
      if (fly) {
        yaw += dt * (x * 0.68 + (reduce || pointer ? 0 : 0.027))
        pitch = clamp(pitch + dt * z * 0.5, -1.29, -0.12)
        cam.position.set(
          Math.sin(yaw) * Math.cos(pitch) * 57,
          4 - Math.sin(pitch) * 57,
          Math.cos(yaw) * Math.cos(pitch) * 57 + 3,
        )
        dirty = true
      } else if (following && !mag) {
        steer(dt, reduce)
        dirty = true
      } else if (mag) {
        if (following) cancelPath()
        const d = (Math.min(dt, 0.083) * (sprint ? 6.8 : 4.42)) / Math.max(1, mag)
        const dx = (Math.cos(yaw) * x + Math.sin(yaw) * z) * d,
          dz = (Math.cos(yaw) * z - Math.sin(yaw) * x) * d
        const p = cam.position
        if (resort.canWalk(p.x + dx, p.z)) p.x += dx
        if (resort.canWalk(p.x, p.z + dz)) p.z += dz
        step += dt * (sprint ? 13 : 9)
        cam.position.y = baseY + 1.64 + (reduce ? 0 : Math.sin(step) * 0.018)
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
    lights.forEach(
      (light, i) => (light.intensity = (i >= 4 ? 7.8 : i === 0 || i === 2 ? 5 : 0.15) + night * 28),
    )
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
    if (lastLocation !== loc.title + besideGuest()) {
      opts.moveButton(loc)
      lastLocation = loc.title + besideGuest()
    }
    renderPlan()
    resort.tint(night)
    key.rotation.y = t * 1.65
    key.position.y = 1.19 + Math.sin(t * 2.1) * 0.08
    tourists(t, guestsNow, cam, visitor)
    const refresh = prevMirror < 0 || now - prevMirror > (dirty ? (high ? (profile.shadow===2048 ? 28 : 53) : profile.shadow ? 110 : 500) : high ? 150 : 350)
    if (refresh) prevMirror = now
    water(reduce ? 0 : t, night, rain, refresh)
    measure(renderer)
    renderer.render(scene, cam)
    dirty = false
    prevDraw = now
  }
  function besideGuest() {
    if (!visitor || fly) return -1
    const p = spots[visitor.spot]
    return !!p.upper === upper && Math.hypot(cam.position.x - p.x, cam.position.z - p.z) < 2.4
      ? visitor.spot
      : -1
  }
  return {
    besideGuest,
    navigate,
    renderPlan,
    upstairs: () => upper,
    resize,
    quality,
    spot,
    spots,
    nearest,
    update,
    frame,
    stop,
    run: (on) => {sprint=on},
    joy: (x, z) => (move = [x, z]),
    clue: () => hide[2],
    order: () => order,
  }
}
