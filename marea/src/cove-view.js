import { profile, fit, measure } from './mobile.js'
import { interior, stopAt } from './interior.js'
import * as T from 'three'
import { horizon } from './bay.js'
import { model, landing, at } from './cove-model.js'
const { sin, cos, PI } = Math
const clamp = (n, a, b) => Math.min(b, Math.max(a, n))
export function coastView(canvas, plan, lot, reduce, insideOnly=false,workDays=0) {
  const gl = new T.WebGLRenderer({ canvas, antialias: profile.shadow > 0, alpha: false })
  gl.shadowMap.enabled = !!profile.shadow
  gl.shadowMap.type = T.PCFSoftShadowMap
  gl.shadowMap.autoUpdate = false
  const scene = new T.Scene(),
    atlas = new T.TextureLoader().load('assets/materials.webp', () => {
      gl.shadowMap.needsUpdate = true
    })
  atlas.colorSpace = T.SRGBColorSpace
  atlas.anisotropy = 4
  const bird = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 1000),
    eye = new T.PerspectiveCamera(72, 1, 0.054, 990)
  eye.rotation.order = 'YXZ'
  let site,
    mode = 0,
    sky,
    env,
    walk = false,
    angle = -0.43,
    elevation = 0.85,
    zoom = 1,
    pos,
    route = [],
    w = 0,
    h = 0,
    t = 0
  const ground = new T.Plane(new T.Vector3(0, 1, 0), -0.16)
  function light(k) {
    mode = k
    if (env) {
      scene.remove(env)
      sky.dispose()
      env.traverse((m) => {
        m.material?.dispose()
        m.geometry?.dispose()
        m.shadow?.dispose()
      })
    }
    env = new T.Group()
    scene.add(env)
    sky = horizon(env, k)
    const sun = env.children.find((a) => a.isDirectionalLight)
    const target = new T.Object3D()
    target.position.set(0, 0, 14)
    scene.add(target)
    sun.target = target
    env.add(target)
    sun.position.set(-23, k === 0 ? 44 : 24, -15)
    sun.castShadow = true
    sun.shadow.mapSize.setScalar(profile.shadow || 512)
    Object.assign(sun.shadow.camera, { left: -28, right: 28, top: 26, bottom: -26, near: 0.5, far: 119 })
    sun.shadow.camera.updateProjectionMatrix()
    sun.shadow.bias = -0.00034
    sun.shadow.normalBias = 0.025
    scene.fog = new T.FogExp2([0xa4d2db, 0xf8ac7f, 0x23365b][k], 0.0027)
    if (k === 2) env.add(new T.HemisphereLight(0xf5e2d6, 0xffdab2, 0.62))
    gl.shadowMap.needsUpdate = true
  }
  let hall, level, arrive
  function inside(f, j, opened, rooms, visitors) {
    if (hall && level !== f) {
      scene.remove(hall.group)
      hall.dispose()
      hall = null
    }
    level = f
    w = 0
    if (site) site.group.visible = !f
    route = []
    arrive = null
    if (!f) return
    if (!hall) {
      gl.shadowMap.needsUpdate=true
      hall = interior(f, plan, atlas, opened, rooms, visitors)
      scene.add(hall.group)
    }
    walk = true
    pos = stopAt(f, j)
  }
  function set(p, i,remaining=0) {
    if (site) {
      scene.remove(site.group)
      site?.dispose()
    }
    inside(null)
    plan = p
    lot = i
    site = model(plan, lot, atlas,remaining)
    scene.add(site.group)
    gl.shadowMap.needsUpdate = true
  }
  if(!insideOnly)set(plan, lot,workDays)
  light(0)
  let film = false,
    drift = false,
    occupants = 0
  function frame(dt, axes, shot) {
    const W = canvas.clientWidth,
      H = canvas.clientHeight
    if (!W || !H) return
    if (W !== w || H !== h) {
      w = W
      h = H
      fit(gl, w, h)
      eye.aspect = w / h
      eye.fov = w < h ? (hall ? 87 : 78) : 63
      eye.updateProjectionMatrix()
    }
    if (shot) {
      eye.fov = w < h ? shot.fov : Math.min(59, shot.fov)
      eye.updateProjectionMatrix()
      eye.position.set(...shot.from)
      eye.lookAt(...shot.at)
    } else if (walk) {
      const terrain = hall || site
      let dx = 0,
        dz = 0
      if (axes.x || axes.z) {
        route = []
        arrive = null
        const v = dt * 4.8
        dx = (axes.x * cos(pos.yaw) + axes.z * sin(pos.yaw)) * v
        dz = (-axes.x * sin(pos.yaw) + axes.z * cos(pos.yaw)) * v
      } else if (route.length) {
        const goal = route[0],
          dist = Math.hypot(goal.x - pos.x, goal.z - pos.z)
        const length = Math.min(dist, dt * 5.7)
        dx = ((goal.x - pos.x) * length) / (dist || 1)
        dz = ((goal.z - pos.z) * length) / (dist || 1)
        if (dist <= length + 0.001) route.shift()
        if (!reduce && dist > 0.25) {
          const a = Math.atan2(-dx, -dz) - pos.yaw
          pos.yaw += Math.atan2(sin(a), cos(a)) * Math.min(1, dt * 6)
        }
      }
      const count = Math.ceil(Math.hypot(dx, dz) / 0.09)
      for (let i = 0; i < count; i++) {
        const x = pos.x + dx / count,
          z = pos.z + dz / count
        if (terrain.clear(x, pos.z)) pos.x = x
        if (terrain.clear(pos.x, z)) pos.z = z
      }
      if (!route.length && arrive) {
        const d = arrive.yaw - pos.yaw,
          a = Math.atan2(sin(d), cos(d)),
          k = reduce ? 1 : 1 - Math.exp(-dt * 7)
        pos.yaw += a * k
        pos.pitch += (arrive.pitch - pos.pitch) * k
        if (Math.abs(a) < 0.005) arrive = null
      }
      eye.position.set(pos.x, 1.78 + (reduce || !count ? 0 : 0.025 * sin(t * 10)), pos.z)
      eye.rotation.set(pos.pitch, pos.yaw, 0)
    } else if (film) {
      if (drift) angle += dt * 0.073
      const distance = 26.5 / (Math.min(1, eye.aspect) * Math.tan((eye.fov * PI) / 360) * zoom)
      const pitch = clamp(elevation - 0.29, 0.12, 1.37)
      eye.position.set(
        distance * sin(angle) * cos(pitch),
        1 + distance * sin(pitch),
        11 - distance * cos(angle) * cos(pitch),
      )
      eye.lookAt(0, 1, 11)
    } else {
      const span = Math.max(24.5, (24 * h) / w) / zoom
      bird.top = span
      bird.bottom = -span
      bird.left = (-span * w) / h
      bird.right = -bird.left
      bird.updateProjectionMatrix()
      bird.position.set(
        68 * sin(angle) * cos(elevation),
        68 * sin(elevation),
        12 - 68 * cos(angle) * cos(elevation),
      )
      bird.lookAt(0, 0.85, 12)
    }
    if (!reduce) t += dt
    if(!hall)site.water(t)
    if(!hall)sky.update({ x: 350, z: 410, yaw: 0, speed: 0 }, t)
    const cam = walk || film ? eye : bird
    if (!hall) site.animate(t, occupants, cam)
    else hall.animate(t, cam, shot?.actors,mode)
    measure(gl)
    gl.render(scene, cam)
  }
  return {
    set,
    inside,
    corridor(j) {
      arrive = stopAt(level, j)
      route = hall.path(pos, arrive)
    },
    occupancy(n) {
      occupants = n
    },
    camera(enabled) {
      route = []
      film = enabled
      drift = enabled && !reduce
    },
    capture() {
      gl.render(scene, eye)
    },
    light,
    frame,
    get mode() {
      return mode
    },
    get pos() {
      return pos
    },
    get walking() {
      return route.length > 0
    },
    view(i) {
      inside(null)
      walk = i >= 0
      route = []
      if (walk) pos = landing(i, plan)
    },
    go(i) {
      route = site.path(pos, landing(i, plan))
      return route.length
    },
    steer(dx, dy) {
      drift = false
      arrive = null
      if (walk) {
        route = []
        pos.yaw -= dx * 0.005
        pos.pitch = clamp(pos.pitch - dy * 0.004, -1.1, 0.93)
      } else {
        angle -= dx * 0.008
        elevation = clamp(elevation + dy * 0.005, 0.38, 1.53)
      }
    },
    scale(n) {
      zoom = n === 0 ? 1 : clamp(n * zoom, 0.66, 2.3)
    },
    reset() {
      zoom = 1
      angle = -0.43
      elevation = 0.85
    },
    point(i) {
      const a = at(i, plan),
        v = new T.Vector3(a.x, 0.4, a.z).project(bird)
      return { x: (v.x + 1) * w * 0.5, y: (1 - v.y) * h * 0.5 }
    },
    tap(x, y) {
      const ray = new T.Raycaster(),
        v = new T.Vector3()
      ray.setFromCamera(new T.Vector2((x / w) * 2 - 1, 1 - (2 * y) / h), walk ? eye : bird)
      if (!ray.ray.intersectPlane(ground, v)) return -1
      if (walk) {
        arrive = null
        route = (hall || site).path(pos, v)
        return route.length
      }
      const a = Math.round(v.x / 11) + 1,
        b = Math.round((v.z - 5) / 10)
      return a < 0 || a > 2 || b < 0 || b > 2 ? -1 : a + b * 3
    },
    dispose() {
      hall?.dispose()
      site?.dispose()
      atlas.dispose()
      sky.dispose()
      env.traverse((o) => {
        o.material?.dispose()
        o.geometry?.dispose()
        o.shadow?.dispose()
      })
      gl.dispose()
      gl.forceContextLoss()
    },
  }
}
