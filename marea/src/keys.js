import * as T from 'three'
import { rooms } from './night.js'

// Brass fobs with enamel inlays, hand-cut teeth and studio strip reflections.
function studio() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  const g = ctx.createLinearGradient(0, 0, 0, 256)
  for (const [p, c] of [
    [0, '#ffcd86'],
    [0.23, '#fffbe9'],
    [0.44, '#5c4834'],
    [0.51, '#201912'],
    [0.62, '#dac08f'],
    [0.78, '#fef9ea'],
    [1, '#271808'],
  ])
    g.addColorStop(p, c)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 512, 256)
  for (let x of [27, 153, 294, 416, 443]) {
    ctx.fillStyle = '#fdfbef'
    ctx.fillRect(x, 19, 16, 180)
    ctx.fillStyle = '#352820'
    ctx.fillRect(x + 16, 19, 7, 180)
  }
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.mapping = T.EquirectangularReflectionMapping
  return map
}
function plate(r) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const g = canvas.getContext('2d')
  const fill = g.createRadialGradient(95, 22, 1, 128, 123, 159)
  fill.addColorStop(0, r.color)
  fill.addColorStop(1, '#091922')
  g.fillStyle = fill
  g.fillRect(0, 0, 256, 256)
  g.strokeStyle = '#f7ca85'
  g.lineWidth = 3
  g.beginPath()
  g.arc(128, 128, 117, 0, Math.PI * 2)
  g.stroke()
  g.textAlign = 'center'
  g.fillStyle = '#fff1c7'
  g.font = 'bold 91px Georgia'
  g.fillText(r.no, 128, 157)
  g.font = 'bold 21px Georgia'
  g.fillText('M A R E A', 128, 78)
  g.fillText('✦', 128, 202)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  return map
}
export function keyRack(canvas, count, reduced) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 10)
  cam.position.z = 5
  const gold = new T.MeshStandardMaterial({ color: 0xffcc73, metalness: 0.86, roughness: 0.23 })
  const light = new T.DirectionalLight(0xffe9cf, 2.4)
  light.position.set(-3, 6, 4)
  scene.add(light, new T.HemisphereLight(0xfff0d2, 0xd6914f, 1.65))
  scene.environment = studio()
  function add(p, geo, x, y, z, material = gold) {
    const m = new T.Mesh(geo, material)
    m.position.set(x, y, z)
    p.add(m)
    return m
  }
  const items = rooms.slice(0, count).map((r, i) => {
    const pivot = new T.Group()
    scene.add(pivot)
    const tag = new T.Group()
    pivot.add(tag)
    tag.rotation.z = -0.145
    const ring = (p, x, y, z, radius, tube) => add(p, new T.TorusGeometry(radius, tube, 10, 48), x, y, z)
    ring(pivot, 0, 0.49, 0, 0.211, 0.029)
    ring(pivot, -0.015, 0.498, 0.02, 0.205, 0.018)
    const blade = new T.Group()
    pivot.add(blade)
    blade.rotation.z = 0.38
    blade.position.set(0.118, 0.264, -0.025)
    ring(blade, 0, 0, 0, 0.134, 0.048)
    add(blade, new T.CylinderGeometry(0.043, 0.052, 0.89, 18), 0, -0.59, 0)
    for (const [y, w] of [
      [-0.98, 0.21],
      [-0.9, 0.146],
      [-0.79, 0.19],
    ]) {
      add(blade, new T.BoxGeometry(w, 0.071, 0.085), w * 0.5, y, 0)
    }
    ring(tag, -0.17, 0.254, 0.02, 0.089, 0.04)
    const coin = add(tag, new T.CylinderGeometry(0.49, 0.49, 0.094, 64), -0.17, -0.29, 0)
    coin.rotation.x = Math.PI / 2
    ring(tag, -0.17, -0.29, 0.045, 0.478, 0.025)
    add(tag, new T.CircleGeometry(0.449, 64), -0.17, -0.29, 0.051, new T.MeshBasicMaterial({ map: plate(r) }))
    return pivot
  })
  let w = 0,
    h = 0,
    prev = -2,
    last = -1
  return {
    refresh() {
      prev = -2
    },
    paint(t, selected, used) {
      const W = canvas.clientWidth,
        H = canvas.clientHeight
      if (!W || !H) return
      if (W === w && H === h && prev === selected && (reduced || t - last < 0.04)) return
      if (W !== w || H !== h) {
        w = W
        h = H
        renderer.setPixelRatio(Math.min(2, devicePixelRatio))
        renderer.setSize(w, h, false)
        const span = Math.max(1.04, (0.86 * count * h) / w)
        cam.top = span
        cam.bottom = -span
        cam.right = (span * w) / h
        cam.left = -cam.right
        cam.updateProjectionMatrix()
      }
      prev = selected
      last = t
      items.forEach((p, i) => {
        const active = i === selected,
          a = reduced ? 0 : t * 1.8 + i
        p.visible = !used.includes(i)
        p.position.x = (((i + 0.5) * 2) / count - 1) * cam.right
        p.position.y = active ? 0.084 : -0.029
        p.rotation.y = reduced ? 0 : Math.sin(a) * (active ? 0.36 : 0.091)
        p.rotation.z = reduced ? 0 : Math.cos(a * 0.75) * (active ? 0.08 : 0.027)
        p.scale.setScalar(active ? 1.16 : 1)
      })
      renderer.render(scene, cam)
    },
    dispose() {
      scene.traverse((m) => {
        m.geometry?.dispose()
        m.material?.map?.dispose()
        m.material?.dispose()
      })
      scene.environment.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
