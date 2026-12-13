import * as T from 'three'
import { animal } from './marine.js'
import { rand } from './engine.js'
import { subject } from './reef.js'
const { sin, cos, PI } = Math
const noise = `
float hash(vec2 v){return fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453);}
float tex(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
float lace(vec2 p){
 p+=.49*vec2(sin(p.y*1.4+t*.46),cos(p.x*1.1+t*.67));
 vec2 g=floor(p),f=fract(p);float m=9.,n=9.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
 vec2 b=vec2(float(i),float(j));
 vec2 d=b+.5+.39*sin(t*.69+6.28*vec2(hash(b+g),hash(b+g+4.33)))-f;
 float v=dot(d,d);n=min(n,max(m,v));m=min(m,v);
 }
 return pow(1.-smoothstep(.0,.13,n-m),1.8);
}`
function backdrop(scene, zone) {
  const t = { value: 0 },
    deep = new T.Color([0x056090, 0x104a63, 0x060f32][zone]),
    top = new T.Color([0x48f9ed, 0x79f2d6, 0x344caa][zone])
  scene.background = deep
  scene.fog = new T.FogExp2(deep, zone === 2 ? 0.048 : 0.046)
  scene.add(
    new T.HemisphereLight(
      zone === 2 ? 0xaaaaff : 0xc6faff,
      zone === 2 ? 0x4943ab : 0xffebd7,
      zone === 2 ? 1.76 : 2.02,
    ),
  )
  const sun = new T.DirectionalLight(zone === 2 ? 0x79edff : 0xfffae7, zone === 2 ? 1.61 : 2.03)
  sun.position.set(-4, 9, 3)
  scene.add(sun)
  const uniforms = { t, deep: { value: deep }, top: { value: top }, night: { value: zone === 2 ? 1 : 0 } }
  const vertexShader = `varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}`
  function sheet(geo, frag, side) {
    const mesh = new T.Mesh(
      geo,
      new T.ShaderMaterial({
        uniforms,
        vertexShader,
        side,
        fragmentShader: `
 uniform float t,night;
 uniform vec3 deep,top;
 varying vec3 v;
 ${noise}
 void main(){vec3 d=normalize(v-cameraPosition);
 ${frag}
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`,
      }),
    )
    scene.add(mesh)
    return mesh
  }
  sheet(
    new T.SphereGeometry(90, 42, 24),
    `
 float up=max(d.y,0.);
 float r=length(d.xz-vec2(-.19,-.94));
 vec2 p=d.xz/(.04+up)*1.5;
 float h=tex(p*3.+t*.134)+.39*tex(p*9.-t*.21);
 float shafts=pow(tex(vec2((d.x+d.y*.31)/(abs(d.z)+.68)*32.+t*.07,1.)),2.);
 vec3 col=mix(deep,top,smoothstep(-.35,.84,up)*(.71+h*.37));
 col+=vec3(.25,.63,.6)*shafts*.19*(.18+up);
 col+=vec3(.89,1.,.94)*smoothstep(.26,.8,up)*(.17*lace(p*2.)+.27*h)* (1.-night*.92);
 col+=vec3(.72,.91,.89)*pow(max(0.,dot(d,normalize(vec3(-.34,.58,-1.)))),52.)*(1.-night*.9);
 `,
    T.BackSide,
  )
  const floor = new T.PlaneGeometry(125, 125, 110, 110)
  floor.rotateX(-PI / 2)
  const v = floor.attributes.position
  for (let i = 0; i < v.count; i++) v.setY(i, 0.12 * sin(v.getX(i) * 1.2) + 0.16 * cos(v.getZ(i) * 0.8))
  sheet(
    floor,
    `vec2 p=v.xz;
 float rip=.052*sin(p.y*22.+sin(p.x*1.7)*1.8+sin(p.y*2.));
 float sun=lace(p*.793+t*.04)*.47+.36*lace(p*.85-t*.03);
 float s=.6+.43*tex(p*.69)+rip+.18*hash(floor(p*82.));
 vec3 col=mix(vec3(.29,.57,.5),vec3(.026,.017,.119),night)*s+top*sun*.6;
 col=mix(col,deep,1.-exp(-.0022*dot(v-cameraPosition,v-cameraPosition)));`,
    T.DoubleSide,
  )
  let seed = 900 * zone
  const r = () => rand(seed++, 47)
  const batches = {},
    temp = new T.Object3D()
  function put(k, c, x, y, z, w, h, d, a = 0, b = 0, l = 0) {
    temp.position.set(x, y, z)
    temp.rotation.set(a, b, l)
    temp.scale.set(w, h, d)
    temp.updateMatrix()
    ;(batches[k] ??= []).push([temp.matrix.clone(), new T.Color(c)])
  }
  const rock = (x, z, w, h) =>
    put(
      'rock',
      [0x246363, 0x28686a, 0x33565d, 0x33504e][Math.floor(r() * 4)],
      x,
      0.01,
      z,
      w,
      h,
      w * 0.95,
      0,
      r() * 3,
      0.12,
    )
  // The three central channels stay open for the camera and the animal tracks.
  for (let i = 0; i < 325; i++) {
    const x = r() * 46 - 23,
      z = 11 - r() * 42
    const rim = Math.abs(x) > 15 || z < -22 || z > 6
    const w = rim ? 2 + r() * 3 : 0.34 + r() * 1.09,
      h = rim ? (0.9 + r() * 1.5) * (z < -22 ? 0.75 : 1.16) : r() * 0.68 + 0.15
    rock(x, z, w, h)
    if (r() < 0.25) continue
    const c = [0xff745b, 0xd34387, 0xffb547, 0x69c58d, 0xa75088][i % 5]
    for (let j = 0; j < 5; j++) {
      const a = j * 1.67,
        X = x + cos(a) * w * 0.4,
        Z = z + sin(a) * w * 0.4
      const y = h * 0.51 + 0.25 * r()
      if (i % 4 === 0) {
        put('stem', c, X, y, Z, 0.073, y * 0.76, 0.073, 0.38 * cos(a), 0, 0.28 * sin(a))
        for (let k = 0; k < 3; k++)
          put(
            'stem',
            c,
            X + 0.108 * sin(a + k * 2),
            y * 1.32,
            Z + 0.115 * cos(k * 2 + a),
            0.038,
            0.45,
            0.038,
            0.62 * cos(k * 2 + a),
            0,
            -0.6 * sin(k * 2 + a),
          )
      } else if (i % 4 === 1) {
        put('bowl', c, X, y * 0.84, Z, 0.13, 0.61, 0.13, 0.31 * cos(a), 0, sin(a) * 0.31)
      } else if (i % 4 === 2) {
        put(
          'weed',
          zone === 2 ? 0x2972a1 : 0x248875,
          X,
          y * 0.68,
          Z,
          0.12,
          y + 0.7,
          0.036,
          0.46 * cos(a),
          a,
          0.6 * sin(a),
        )
      } else {
        put('leaf', c, X, y * 0.65, Z, 0.4, 0.07, 0.39, 0.15, r() * 4, 0.14)
      }
    }
  }
  for (let j = 0; j < 32; j++) {
    const x = zone === 1 ? (j % 2 ? 17 : -17) : j % 2 ? 3.75 + r() * 2 : -3.75 - r() * 2,
      z = -5 - r() * 21
    if (zone === 1) {
      const h = 1.6 + 5.9 * r()
      put('column', 0x99aa90, x, h / 2, z, 0.61, h, 0.61)
      put('box', 0xb4bd99, x, h, z, 1.58, 0.31, 1.58)
      put('box', 0x879f90, x, 0.31, z, 1.59, 0.63, 1.59)
    } else {
      rock(x, z, 1.9 + r(), 0.65 + r() * 0.94)
      if (zone === 2 && j % 3 === 0)
        put('glow', j % 2 ? 0xfe55c6 : 0x43f8ff, x, 2.43, z, 0.063, 1.15, 0.08, 0, 0, 0.15)
    }
  }
  if (zone === 1) {
    for (let i = 0; i < 8; i++) {
      put('box', 0x789d8f, -5 + i * 1.51, 6.43, -21.95, 1.5, 0.87, 1.73)
      put('column', 0x92aea0, i % 2 ? 6.7 : -6.7, 3, -21.95, 0.79, 6, 0.79)
    }
    for (let j = 0; j < 24; j++) {
      const x = -12 + r() * 24,
        z = -18 * r()
      put('pot', 0xbc7143, x, 0.39, z, 0.305, 0.435, 0.305)
      put('bowl', 0xb67b52, x, 0.744, z, 0.166, 0.29, 0.166)
    }
  }
  if (zone === 2)
    for (let i = 0; i < 78; i++) {
      const a = i * 2.4
      put('rock', 0x25243a, 14 * cos(a), 11 + sin(a) * 0.72, -12 + 12 * sin(a), 3.1, 1.65, 3.3)
    }
  const builders = {
    rock: () => {
      const g = new T.IcosahedronGeometry(1, 2),
        p = g.attributes.position,
        colors = []
      for (let j = 0; j < p.count; j++) {
        const x = p.getX(j),
          y = p.getY(j),
          z = p.getZ(j)
        const r = 0.935 + 0.062 * sin(x * 8 + z * 4) * cos(y * 7 - z * 4) + 0.076 * sin(9 * z + y)
        p.setXYZ(j, r * x, r * y, r * z)
        const f = 0.62 + 0.43 * y + 0.14 * cos(24 * x + z * 12)
        colors.push(f * 1.35, f, f * 0.89)
      }
      g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
      return g
    },
    stem: () => new T.CylinderGeometry(0.62, 1, 1, 6),
    bowl: () => new T.CylinderGeometry(1, 0.6, 1, 9, 1, true),
    weed: () => new T.OctahedronGeometry(),
    leaf: () => new T.SphereGeometry(1, 8, 5),
    box: () => new T.BoxGeometry(),
    column: () => new T.CylinderGeometry(0.82, 1, 1, 12),
    glow: () => new T.OctahedronGeometry(),
    pot: () => new T.SphereGeometry(1, 10, 8),
  }
  for (const [k, batch] of Object.entries(batches)) {
    const mat =
      k === 'glow'
        ? new T.MeshBasicMaterial()
        : new T.MeshLambertMaterial({
            side: T.DoubleSide,
            flatShading: k !== 'rock',
            vertexColors: k === 'rock',
            emissive: zone === 2 && ['bowl', 'stem', 'leaf'].includes(k) ? 0x270839 : 0,
          })
    const mesh = new T.InstancedMesh(builders[k](), mat, batch.length)
    batch.forEach(([m, c], i) => {
      mesh.setMatrixAt(i, m)
      mesh.setColorAt(i, c)
    })
    scene.add(mesh)
  }
  const points = new T.BufferGeometry()
  points.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      Array.from({ length: 1550 }, () => [r() * 38 - 19, r() * 10, 7 - r() * 36]).flat(),
      3,
    ),
  )
  scene.add(
    new T.Points(
      points,
      new T.ShaderMaterial({
        uniforms,
        depthWrite: false,
        transparent: true,
        blending: T.AdditiveBlending,
        vertexShader: `
 uniform float t,night;varying float v;void main(){
 vec3 p=position;p.y=mod(p.y+t*.106,10.);p.x+=sin(t*.49+p.z)*.25;
 vec4 q=viewMatrix*vec4(p,1.);v=(.35+.65*night)*smoothstep(0.,2.,-q.z)*(.66+.34*sin(t+p.x*7.));
 gl_PointSize=clamp((13.+night*35.)/(-q.z),1.,9.);gl_Position=projectionMatrix*q;}`,
        fragmentShader: `varying float v;void main(){gl_FragColor=vec4(.44,.94,1.,v*(1.-smoothstep(.04,.48,length(gl_PointCoord-.5))));}`,
      }),
    ),
  )
  // Schools are animated in two instanced draws, with phase-offset tails.
  const school = new T.InstancedMesh(new T.SphereGeometry(1, 9, 6), new T.MeshLambertMaterial(), 99)
  const tails = new T.InstancedMesh(new T.ConeGeometry(0.09, 0.13, 3), school.material, 99)
  for (const mesh of [school, tails]) {
    mesh.frustumCulled = false
    scene.add(mesh)
    for (let i = 0; i < 99; i++)
      mesh.setColorAt(i, new T.Color(zone === 2 ? 0x9bd8ff : i % 2 ? 0xffcb54 : 0xdfebde))
  }
  const schoolSeed = Array.from({ length: 99 }, () => [r() * 5 - 2.5, r() * 1.75, r() * 2.8])
  const rays = []
  for (let i = 0; i < 13; i++) {
    const g = new T.PlaneGeometry(0.34 + r() * 1.43, 14)
    const m = new T.Mesh(
      g,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        side: T.DoubleSide,
        uniforms,
        vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `varying vec2 v;uniform float night;void main(){
 gl_FragColor=vec4(.45,.96,.9,(.075-night*.046)*pow(sin(v.x*3.14159),1.8)*smoothstep(.14,.88,v.y));}`,
      }),
    )
    m.position.set(-12 + r() * 20, 5, -5 - r() * 17)
    m.rotation.z = 0.26 + r() * 0.21
    rays.push(m)
    scene.add(m)
  }
  return (time) => {
    t.value = time
    rays.forEach((m, i) => (m.rotation.z = 0.35 + 0.059 * sin(i + time * 0.23)))
    schoolSeed.forEach(([a, b, c], i) => {
      const k = Math.floor(i / 33),
        u = time * 0.111 + k * 2.1
      const x = a + 12 * sin(u),
        y = 3.8 + k * 0.56 + b + 0.21 * cos(2 * u + i),
        z = -12 + c - 3 * k + 3 * cos(u)
      temp.position.set(x, y, z)
      temp.rotation.set(0, Math.atan2(3 * sin(u), 12 * cos(u)), 0.092 * sin(time * 2 + i))
      temp.scale.set(0.194, 0.071, 0.052)
      temp.updateMatrix()
      school.setMatrixAt(i, temp.matrix)
      temp.translateX(-0.21)
      temp.rotateY(0.5 * sin(time * 9 + i))
      temp.rotateZ(-PI / 2)
      temp.scale.set(1, 1, 0.35)
      temp.updateMatrix()
      tails.setMatrixAt(i, temp.matrix)
    })
    school.instanceMatrix.needsUpdate = tails.instanceMatrix.needsUpdate = true
  }
}
function dispose(node) {
  node.traverse((o) => {
    o.geometry?.dispose()
    o.material?.dispose()
    if (o.isInstancedMesh) o.dispose()
  })
}
export function reefView(canvas) {
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: false })
  let scene, water, life, zone, w, h
  const cam = new T.PerspectiveCamera(65, 1, 0.052, 110)
  cam.rotation.order = 'YXZ'
  function select(k) {
    if (zone === k) return
    if (scene) dispose(scene)
    zone = k
    scene = new T.Scene()
    water = backdrop(scene, zone)
    life = [0, 1, 2, 3].map((j) => animal(j === 3 ? 9 : 3 * zone + j))
    for (const a of life) scene.add(a.root)
  }
  function render(p, t, whale, preview = false) {
    const W = canvas.clientWidth,
      H = canvas.clientHeight
    if (!W || !H) return
    if (w !== W || h !== H) {
      w = W
      h = H
      gl.setPixelRatio(Math.min(devicePixelRatio, 1.8, Math.sqrt(1060000 / W / H)))
      gl.setSize(W, H, false)
      cam.aspect = w / h
      // Keep a constant field in the central square used by the camera.
      cam.fov = (2 * Math.atan(0.635 / Math.min(1, cam.aspect)) * 180) / PI
      cam.updateProjectionMatrix()
    }
    water(t)
    life.forEach((a, i) => {
      a.root.visible = i < 3 || whale
      if (a.root.visible) a.update(t)
    })
    if (preview) {
      const v = subject(zone * 3, t)
      cam.position.set(v.x + 0.5, v.y + 0.18, v.z + (zone === 2 ? 2.73 : 3.22))
      cam.lookAt(v.x, v.y - (w < h ? 0.8 : 0), v.z)
    } else {
      cam.position.set(p.x, p.y, p.z)
      cam.rotation.set(p.pitch, -p.yaw, 0)
    }
    gl.render(scene, cam)
  }
  return {
    select,
    render,
    capture() {
      gl.render(scene, cam)
    },
    close() {
      dispose(scene)
      gl.dispose()
      gl.forceContextLoss()
    },
  }
}
