import * as T from 'three'
import { guests } from './world.js'
import { center } from './floors.js'

const tint = [0x9c402f, 0x125c79, 0xd29146, 0x1b785e, 0xa03558, 0x774936]
export function visitor(id, x, z, yaw, moving = false, bag = true) {
  return {
    x,
    z,
    yaw,
    moving,
    bag,
    identity: id ^ 1,
    uniform: [0xf4e4c4, 0x145584, 0xb86639, 0x23543e, 0x6c3a63, 0x3c3540][id],
    color: tint[id],
  }
}
export function attendant(x, z, yaw, moving, cart) {
  return { x, z, yaw, moving, cart, identity: 3, uniform: 0x087f79, staff: true }
}
export function parade(f, t) {
  if (f.office) {
    const a = t % 18,
      arrived = a >= 5 && a < 10
    const n = a < 5 ? a / 5 : a < 10 ? 1 : Math.max(0, 1 - (a - 10) / 5)
    return [
      visitor(0, -0.78, 2.6 - 5.63 * n, a < 10 ? Math.PI : 0, !arrived && a < 15),
      visitor(3, 1.24, 1.04 + 1.3 * Math.cos(t * 0.66), Math.sin(t * 0.66) > 0 ? Math.PI : 0, true),
    ]
  }
  const span = f.places.length * 4 - 1
  const leg = (2 * span) / 1.4
  const phase = t % (2 * leg)
  const dir = phase < leg ? 1 : -1
  const a = t % 19
  const x = center(f, 1)
  return [
    attendant(dir * ((phase % leg) * 1.4 - span), 2.62, (dir * Math.PI) / 2, true, true),
    visitor(
      1,
      x,
      1.32 - 5 * Math.min(1, Math.max(0, (a - 3) / 5), Math.max(0, (17 - a) / 5)),
      a < 11 ? Math.PI : 0,
      (a >= 3 && a < 8) || (a >= 12 && a < 17),
    ),
  ]
}
export function company(group, f, open, visitors = []) {
  let people = []
  const cast = guests(group, (i) => people[i])
  const uniforms =
    f.venue && open ? [
      attendant(-8,-5.7,0,false,false),
      attendant(.1,-3.97,.48,false,false),
      attendant(8,-4.7,0,false,false)
    ] : f.office && open
      ? [1, 0, 2].map((j, i) => ({
          x: center(f, j) - 0.44,
          z: i === 0 ? -5.61 : -5.324,
          yaw: 0,
          moving: false,
          staff: true,
          identity: [0, 3, 2][i],
          uniform: [0x233955, 0x104f63, 0x443336][i],
        }))
      : []
  const residents = visitors
    .filter((e) => f.places.includes(e.room.no))
    .map((e) => visitor(e.g.id, center(f, e.room.index) + (f.main?0.20:0.49), f.main?-3.40:-3.95, 0.28, false, false))
  const shade = new T.InstancedMesh(
    new T.CircleGeometry(0.5, 22),
    new T.MeshBasicMaterial({ color: 0x190e04, transparent: true, opacity: 0.19, depthWrite: false }),
    12,
  )
  shade.frustumCulled = false
  group.add(shade)
  const props = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshLambertMaterial(), 96)
  props.frustumCulled = false
  props.instanceMatrix.setUsage(T.DynamicDrawUsage)
  group.add(props)
  const basis = new T.Matrix4(),
    tmp = new T.Object3D(),
    color = new T.Color()
  let k
  function box(c, x, y, z, w, h, d) {
    tmp.position.set(x, y, z)
    tmp.scale.set(w, h, d)
    tmp.updateMatrix()
    props.setMatrixAt(k, tmp.matrix.premultiply(basis))
    props.setColorAt(k++, color.setHex(c))
  }
  function luggage(c) {
    box(c, 0.37, 0.39, -0.17, 0.32, 0.55, 0.37)
    for (const x of [0.27, 0.47]) {
      box(0xc6a963, x, 0.39, -0.17, 0.026, 0.555, 0.38)
      box(0xd8ccb2, x, 0.81, -0.16, 0.019, 0.31, 0.019)
      for (const z of [-0.29, -0.04]) box(0x272a31, x, 0.08, z, 0.062, 0.093, 0.06)
    }
    box(0x241e1c, 0.37, 0.965, -0.16, 0.249, 0.045, 0.045)
    box(0xfaf2d1, 0.37, 0.786, 0.03, 0.103, 0.146, 0.017)
  }
  function linen() {
    for (const y of [0.19, 0.67, 1.02]) box(0x624339, 0, y, 0.76, 0.69, 0.065, 0.85)
    for (const side of [-1, 1]) {
      for (const z of [0.4, 1.12]) {
        box(0xefbc71, side * 0.31, 0.62, z, 0.031, 1, 0.036)
        box(0x171f27, side * 0.31, 0.09, z, 0.068, 0.17, 0.146)
      }
      for (let i = 0; i < 3; i++)
        box(i % 2 ? 0xe7cf9b : 0xfffcf1, 0.155 * side, 0.276 + i * 0.136, 0.75, 0.291, 0.119, 0.634)
      box(0x97d5d4, 0.128 * side, 1.169, 0.96, 0.13, 0.234, 0.14)
    }
    box(0xe9cb86, 0, 1.11, 0.4, 0.699, 0.041, 0.043)
    box(0xfff5dd, 0, 1.131, 0.56, 0.566, 0.14, 0.292)
  }
  return (t, cam, actors) => {
    const background = open && actors === undefined ? parade(f, t) : []
    if(f.main&&!f.office&&!f.private){
      residents.forEach((person,i)=>{
        const phase=(t+i*4)%20
        // A short unobstructed path between the entry and the foot of the bed.
        const d=Math.max(0,Math.min(1,(phase-4)/2,(12-phase)/2))
        person.z=-3.4+d*1.45
        person.moving=d>0&&d<1
        person.yaw=.26+Math.PI*Math.max(0,Math.min(1,phase-8,14-phase))
      })
    }
    if(f.main&&!f.office)background.splice(1,1,...residents)
    else if (residents.length) background.splice(1, 1, ...residents)
    people = [...uniforms, ...(actors ?? background)].map((p) => ({ ...p, height: 0.16 }))
    shade.count = 0
    k = 0
    for (const a of people) {
      if (Math.hypot(a.x - cam.position.x, a.z - cam.position.z) < 1.17) continue
      tmp.position.set(a.x, 0.178, a.z)
      tmp.scale.set(0.79, 0.47, 1)
      tmp.rotation.x = -Math.PI / 2
      tmp.updateMatrix()
      shade.setMatrixAt(shade.count++, tmp.matrix)
      tmp.rotation.x = 0
      basis.makeRotationY(a.yaw)
      basis.setPosition(a.x, 0.16, a.z)
      if (a.bag) luggage(a.color)
      if (a.cart) linen()
      if (a.staff) box(0xffdb8d, -0.112, 1.253, 0.122, 0.101, 0.049, 0.023)
    }
    shade.instanceMatrix.needsUpdate = true
    props.count = k
    props.instanceMatrix.needsUpdate = true
    if (props.instanceColor) props.instanceColor.needsUpdate = true
    cast(t, people.length, cam)
  }
}
