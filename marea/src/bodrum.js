import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { batch, horizon, launch } from './bay.js'
import { rand } from './engine.js'
import { town, vessel } from './district.js'
import { xs, zs, pathFor, sample, places } from './streets.js'
const { PI, sin, cos } = Math
const tau = 2 * PI
function print(text, bg = '#13394b', color = '#fff2c9', ratio = 5) {
  const c = document.createElement('canvas')
  c.width = 768
  c.height = Math.round(768 / ratio)
  const g = c.getContext('2d')
  g.fillStyle = bg
  g.fillRect(0, 0, c.width, c.height)
  g.fillStyle = g.strokeStyle = color
  g.lineWidth = 4
  g.strokeRect(9, 9, c.width - 18, c.height - 18)
  g.textBaseline = 'middle'
  g.textAlign = 'center'
  g.font = 'bold ' + Math.floor(c.height * 0.55) + 'px Georgia,serif'
  g.fillText(text, 384, c.height * 0.54, 694)
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}
function mesh(parent, geo, mat, x, y, z, ry = 0) {
  const m = new T.Mesh(geo, mat)
  parent.add(m)
  m.position.set(x, y, z)
  m.rotation.y = ry
  return m
}
function sign(scene, title, x, y, z, w, ry = 0, bg) {
  return mesh(
    scene,
    new T.PlaneGeometry(w, w / 5),
    new T.MeshBasicMaterial({ map: print(title, bg), side: T.DoubleSide }),
    x,
    y,
    z,
    ry,
  )
}
function roadster(scene, paint, night) {
  const car = new T.Group()
  scene.add(car)
  const { part, flush } = batch(car)
  const body = new T.MeshStandardMaterial({ color: paint, metalness: 0.24, roughness: 0.27 })
  const round = (x, y, z, w, h, d, r, mat = body) =>
    mesh(car, new RoundedBoxGeometry(w, h, d, 3, r), mat, x, y, z)
  const black = new T.MeshStandardMaterial({ color: 0x101a23, roughness: 0.5 }),
    chrome = new T.MeshStandardMaterial({ color: 0xe2dac8, roughness: 0.27 })
  const seat = new T.MeshStandardMaterial({ color: 0xba633a })
  round(0, 0.55, 0, 2.04, 0.67, 4.32, 0.23)
  round(0, 0.87, -1.42, 1.97, 0.32, 1.47, 0.14).rotation.x = -0.06
  round(0, 0.85, 1.42, 2.01, 0.39, 1.53, 0.16)
  round(0, 0.85, 0.01, 1.77, 0.18, 1.89, 0.08, black)
  round(0, 0.31, 0, 2.05, 0.13, 4.23, 0.06, black)
  round(0, 0.78, 2.136, 1.94, 0.23, 0.1, 0.05, black)
  round(0, 0.48, 2.16, 1.96, 0.083, 0.1, 0.04, chrome)
  round(0, 0.99, 2.05, 1.87, 0.05, 0.2, 0.02, black)
  for (const s of [-1, 1]) {
    round(s * 0.93, 0.9, 0, 0.19, 0.28, 2.16, 0.08)
    round(s * 0.45, 1.055, 0.43, 0.667, 0.61, 0.28, 0.12, seat).rotation.x = 0.16
    round(s * 0.45, 1.348, 0.487, 0.42, 0.28, 0.19, 0.085, seat)
    round(s * 1.06, 1.084, -0.53, 0.3, 0.138, 0.21, 0.055)
    round(s * 0.879, 1.226, -0.57, 0.048, 0.56, 0.06, 0.015, chrome).rotation.x = 0.63
    part('light', night ? 0xff3423 : 0xec1d24, s * 0.593, 0.793, 2.193, 0.683, 0.084, 0.042)
    part('light', 0xffefd1, s * 0.682, 0.775, -2.139, 0.47, 0.095, 0.045)
    for (const z of [-1.31, 1.34]) {
      part('pole', 0x0b1419, s * 0.96, 0.372, z, 0.755, 0.248, 0.755, 0, 0, PI / 2)
      part('pole', 0xced6d7, s * 1.088, 0.372, z, 0.56, 0.026, 0.56, 0, 0, PI / 2)
      part('pole', 0x192630, s * 1.105, 0.372, z, 0.494, 0.02, 0.494, 0, 0, PI / 2)
      for (let a = 0; a < PI; a += PI / 6)
        part('block', 0xd9dddd, s * 1.119, 0.372, z, 0.024, 0.488, 0.037, a)
      part('pole', 0xaf8d58, s * 1.13, 0.372, z, 0.159, 0.019, 0.159, 0, 0, PI / 2)
    }
    part('pole', 0x323c42, s * 0.66, 0.295, 2.155, 0.152, 0.2, 0.152, PI / 2)
  }
  const glass = new T.MeshPhongMaterial({ color: 0x588999, transparent: true, opacity: 0.64 })
  round(0, 1.225, -0.57, 1.74, 0.545, 0.047, 0.02, glass).rotation.x = 0.63
  round(0, 1.461, -0.403, 1.81, 0.051, 0.08, 0.018, chrome)
  part('oval', 0xf0e8cf, -0.46, 1.163, 0.15, 0.594, 0.534, 0.39)
  part('oval', 0xb57a54, -0.46, 1.512, 0.094, 0.32, 0.399, 0.36)
  part('oval', 0x36271f, -0.46, 1.605, 0.115, 0.357, 0.279, 0.392)
  part('oval', 0xfaab55, -0.46, 1.659, 0.092, 0.38, 0.198, 0.41)
  part('light', 0xfad580, 0, 0.78, 2.198, 0.106, 0.076, 0.023)
  sign(car, 'M A R E A', 0, 0.602, 2.194, 0.623)
  const shade = mesh(
    car,
    new T.PlaneGeometry(3.66, 5.88),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 v; void main(){vec2 p=abs(v-.5);float k=length(max(p-vec2(.18,.28),0.));gl_FragColor=vec4(.008,.014,.023,.67*(1.-smoothstep(.02,.24,k)));}',
    }),
    0,
    0.049,
    0,
  )
  shade.rotation.x = -PI / 2
  if (night) {
    const light = new T.SpotLight(0xffe3ab, 100, 27, 0.63, 0.7, 1.24)
    light.position.set(0, 0.91, -2.3)
    light.target.position.set(0, 0, -8)
    car.add(light, light.target)
  }

  flush()
  return car
}
function seafront(scene, mode) {
  const water = mesh(
    scene,
    new T.PlaneGeometry(1300, 700),
    new T.ShaderMaterial({
      uniforms: { clock: { value: 0 }, shade: { value: mode } },
      vertexShader: `
 varying vec3 pos;
 void main(){pos=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
      fragmentShader: `
 varying vec3 pos;
 uniform float clock,shade;
 void main(){
 vec2 p=pos.xz;
 vec3 ray=normalize(pos-cameraPosition);
 float wave=sin(p.x*.91+p.y*3.7+clock)+sin(p.x*1.6-p.y*2.36+clock*1.4)+sin(p.y*7.+sin(p.x*.48+clock)*3.);
 vec3 base=mix(vec3(.003,.43,.4),vec3(.017,.17,.32),smoothstep(14.,74.,p.y+wave*3.));
 vec3 col=mix(base,vec3(.58,.73,.82),clamp(.54+ray.y*2.7+.09*wave,0.,.72));
 if(shade>.5) col*=vec3(.97,.53,.4);
 if(shade>1.5) col*=vec3(.12,.25,.48);
 col+=vec3(1.,.83,.6)*pow(max(0.,dot(normalize(vec3(1.,0.,.32)),normalize(vec3(ray.x,wave*.05,ray.z)))),70.)*smoothstep(.8,2.7,wave)*2.;
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`,
    }),
    0,
    -0.56,
    350,
  )
  water.rotation.x = -PI / 2
  return water.material.uniforms.clock
}
function asphalt() {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const ctx = c.getContext('2d'),
    img = ctx.createImageData(512, 512)
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 94 + rand(i, 1) * 28 + sin(i * 0.001) * 2
    img.data.set([v - 6, v - 3, v, 255], i)
  }
  ctx.putImageData(img, 0, 0)
  const tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.repeat.set(25, 20)
  tex.anisotropy = 4
  return tex
}
function architecture(scene, s, mode) {
  const city = town(s)
  const { part: P, flush } = batch(scene)
  const B = (...v) => P('block', ...v)
  const warm = mode === 2
  const white = 0xfdf6e6,
    blue = 0x246ca2,
    wood = 0xa7734c
  const pavement = 0xe2d4bd,
    window = warm ? 0xffcc81 : 0x214058
  let seed = 191
  const R = () => rand(seed++, 315)
  const road = mesh(
    scene,
    new T.PlaneGeometry(318, 254),
    new T.MeshLambertMaterial({ map: asphalt() }),
    0,
    0,
    -112,
  )
  road.rotation.x = -PI / 2
  road.receiveShadow = true
  B(0xab9b77, 0, -2.1, -185, 470, 4, 400)
  for (const x of [-72, 72])
    for (const z of [-56, -168]) {
      B(pavement, x, 0.078, z, 130, 0.16, 98)
      B(0x92a466, x, 0.16, z, 123, 0.08, 91)
    }
  B(pavement, 0, 0.077, 11, 320, 0.16, 8)
  B(pavement, 0, 0.077, -239, 331, 0.16, 16)
  for (const x of [-159, 159]) B(pavement, x, 0.08, -112, 16, 0.16, 238)
  for (const x of xs) {
    for (let z = -218; z < 0; z += 6)
      if (zs.every((a) => Math.abs(z - a) > 9)) B(0xfaf3d6, x, 0.015, z, 0.136, 0.018, 2.85)
    for (const z of [-56, -168])
      for (const side of [-1, 1]) {
        B(white, x + side * 6.5, 0.012, z, 0.154, 0.019, 98)
        for (let i = -3; i <= 3; i++)
          for (const k of [-1, 1]) B(white, x + i * 1.57, 0.02, z + k * 46, 0.79, 0.018, 3.34)
      }
  }
  for (const z of zs) {
    for (let x = -138; x <= 138; x += 6)
      if (xs.every((a) => Math.abs(x - a) > 9)) B(0xffefc0, x, 0.015, z, 2.9, 0.018, 0.153)
    for (const x of [-72, 72])
      for (const side of [-1, 1]) {
        B(white, x, 0.011, z + side * 6.5, 130, 0.018, 0.143)
        for (let i = -3; i <= 3; i++)
          for (const k of [-1, 1]) B(white, x + k * 62, 0.02, z + i * 1.57, 3.33, 0.018, 0.864)
      }
  }
  for (let i = -152; i <= 152; i += 4) {
    P('pole', 0x35555b, i, 0.71, 14.47, 0.085, 1.46, 0.085)
    B(wood, i, 1.38, 14.47, 4.06, 0.112, 0.128)
    B(0x527780, i, 0.79, 14.47, 4, 0.057, 0.057)
  }
  const leafGeom = new T.BufferGeometry(),
    verts = [],
    ind = []
  for (let i = 0; i <= 9; i++) {
    const f = i / 9,
      r = 2.84 * f,
      y = 1.35 * sin(f * 2.65) - f * f * 1.38
    for (const u of [-1, 0, 1])
      verts.push(r, y - Math.abs(u) * 0.21 * sin(f * PI), u * 0.48 * sin(f * PI) ** 0.65)
    if (i)
      for (let j = 0; j < 2; j++) {
        let k = i * 3 + j
        ind.push(k, k + 1, k - 3, k - 3, k + 1, k - 2)
      }
  }
  leafGeom.setAttribute('position', new T.Float32BufferAttribute(verts, 3))
  leafGeom.setIndex(ind)
  leafGeom.computeVertexNormals()
  const leaves = []
  function palm(x, z, h) {
    P('pole', 0x926747, x, h / 2, z, 0.338, h, 0.338)
    for (let n = 0; n < 9; n++) P('pole', 0x644b34, x, h - n * 0.245, z, 0.406, 0.084, 0.41)
    for (let n = 0; n < 13; n++) {
      const tmp = new T.Object3D()
      tmp.position.set(x, h, z)
      tmp.rotation.set(0, n * 2.4, R() * 0.67 - 0.35, 'YXZ')
      tmp.scale.setScalar(0.74 + R() * 0.59)
      tmp.updateMatrix()
      leaves.push([tmp.matrix, new T.Color([0x287248, 0x5d8b37, 0x467734, 0x97a84b][n % 4])])
    }
  }
  function flower(x, z) {
    B(0xb98363, x, 0.49, z, 2.66, 0.68, 0.76)
    P('rock', 0x287657, x, 1.06, z, 2.78, 1.24, 0.98)
    for (let j = 0; j < 10; j++)
      P(
        'rock',
        [0xe73084, 0xf76693, 0xbb1b60][j % 3],
        x + (R() - 0.5) * 2.31,
        1.22 + R() * 0.49,
        z + R() * 0.51,
        0.61,
        0.55,
        0.52,
      )
  }
  function lamp(x, z) {
    P('pole', 0x344646, x, 2.37, z, 0.125, 4.6, 0.125)
    P('pole', 0x324653, x, 0.51, z, 0.32, 0.87, 0.32)
    P('light', 0xffe6a1, x, 4.71, z, 0.49, 0.78, 0.49)
    P('cone', 0x234046, x, 5.26, z, 0.83, 0.44, 0.83)
  }
  for (const z of zs)
    for (let x = -132; x < 140; x += 24) {
      if (Math.abs(x) < 8) continue
      palm(x, z - 8.73, 5 + R() * 3.1)
      lamp(x + 3, z + 8.4)
      if (z === 0) {
        palm(x + 7, 11.4, 5.9 + R() * 2.67)
        flower(x + 3, -8.15)
      }
    }
  for (const x of xs)
    for (const z of [-22, -76, -134, -202]) {
      palm(x + 8.43, z, 6.33)
      lamp(x - 8.3, z + 5.2)
    }
  const leaf = new T.InstancedMesh(leafGeom, new T.MeshLambertMaterial({ side: T.DoubleSide }), leaves.length)
  leaves.forEach(([matrix, color], i) => {
    leaf.setMatrixAt(i, matrix)
    leaf.setColorAt(i, color)
  })
  scene.add(leaf)
  // Whitewashed terraces, recessed shutters, fabric awnings and bougainvillea
  function house(x, z, w, n, rot, title = '', style = 0) {
    const dx = cos(rot),
      dz = -sin(rot)
    const pos = (u, v) => [x + u * dx - v * dz, z + u * dz + v * dx]
    function block(col, u, h, v, a, b, c, type = 'block') {
      const [X, Z] = pos(u, v)
      P(type, col, X, h, Z, a, b, c, 0, rot)
    }
    const paint = [0xfdf8ee, 0xf0e4cf, 0xfff3e3, 0xf9eedd][Math.floor(R() * 4)]
    const tint = [blue, 0x156663, 0x387ea0, 0xb96243][style]
    const h = n * 3.35
    block(paint, 0, h / 2, 0, w, h, 11)
    block(white, 0, h, 0, w + 0.39, 0.32, 11.43)
    block(paint, -w * 0.18, h + 0.84, 0, w * 0.37, 1.66, 6.66)
    const num = Math.floor(w / 3.67)
    for (let j = 0; j < n; j++) {
      const y = j * 3.35
      for (let k = 0; k < num; k++) {
        const u = w * ((k + 0.5) / num - 0.5)
        block(window, u, y + 1.61, 5.53, 1.64, 2.32, 0.13, warm && k % 3 ? 'light' : 'block')
        block(white, u, y + 1.61, 5.63, 0.062, 2.35, 0.08)
        for (let side of [-1, 1]) block(tint, u + side * 1.134, y + 1.66, 5.59, 0.47, 2.24, 0.19)
        if (j) {
          block(white, u, y + 0.16, 6.12, 3.47, 0.32, 1.51)
          block(tint, u, y + 1.14, 6.84, 3.44, 0.093, 0.09)
          for (let side of [-1, 0, 1]) block(tint, u + side * 1.55, y + 0.65, 6.84, 0.061, 0.94, 0.073)
        }
      }
    }
    if (!title) {
      for (let k = 0; k < 10; k++)
        block(k % 2 ? tint : white, (k - 4.5) * w * 0.095, 2.91, 6.68, w * 0.096, 0.25, 2.44)
      const [X, Z] = pos(w * 0.31, 7.35)
      flower(X, Z)
    } else {
      block(tint, 0, 3.27, 7.57, 12, 0.41, 4.43)
      for (const side of [-1, 1]) block(white, side * 5.41, 1.8, 9.33, 0.54, 3.6, 0.59)
      const [X, Z] = pos(0, 10)
      sign(scene, title, X, 4.11, Z, 10.7, rot, style === 3 ? '#893d2b' : '#114958')
    }
  }
  for (const x of [-144, 0, 144])
    for (const side of [-1, 1])
      for (const z of [-27, -89, -135, -198]) {
        if (x === -144 && side === -1 && z < -110) continue
        house(x + side * 19, z, 15, 1 + Math.floor(R() * 3), (-side * PI) / 2, '', Math.floor(R() * 4))
      }
  for (const x of [-112, -62, -41, 40, 64, 89, 111]) {
    house(x, -20, 18, 2 + Math.floor(R() * 2), 0, '', Math.floor(R() * 4))
    house(x, -203, 17, 2, PI, '', 2)
  }
  for (const x of [-106, -32, 37, 110]) house(x, -92, 17, 2, PI, '', 1)
  for (const x of [-71, 69])
    for (let j = 0; j < 11; j++) {
      const u = x + (R() - 0.5) * 67,
        v = -41 - R() * 32
      P('cone', 0x306146, u, 4, v, 2.44, 10, 2.44)
    }
  house(-90, -21, 23, 3, 0, 'M A R E A', 1)
  house(-166, -56, 32, 4, PI / 2, 'L U N A')
  house(166, -56, 35, 3, -PI / 2, 'R I V A', 3)
  house(-68, -134, 31, 2, 0, 'B E L E D İ Y E', 1)
  // Castle and waterfront
  B(0xb79c79, 70, 5, -141, 37, 10, 20)
  for (const x of [52, 88]) {
    P('pole', 0xb4997a, x, 7, -131, 13, 14, 13)
    for (let k = 0; k < 14; k++) {
      const a = (tau * k) / 14
      B(0xbda381, x + 5.86 * sin(a), 14.51, -131 + 5.86 * cos(a), 1.45, 1.34, 1.41, 0, a)
    }
  }
  sign(scene, 'K A L E', 70, 4.52, -130.83, 8)
  const wheels = []
  for (let i = 0; i < 3; i++) {
    const x = -170 - i * 5,
      z = -153 - i * 18
    P('pole', white, x, 5, z, 8, 10, 8)
    P('cone', 0xad5132, x, 11, z, 9, 4, 9)
    const rotor = new T.Group()
    rotor.position.set(x + 4.5, 8, z)
    scene.add(rotor)
    const arms = batch(rotor)
    for (let j = 0; j < 10; j++) {
      const a = (j * tau) / 10
      arms.part('block', wood, 0, 3 * cos(a), 3 * sin(a), 0.128, 6.67, 0.11, a)
      arms.part('block', white, 0.05, 4.47 * cos(a), 4.47 * sin(a), 0.074, 3.7, 0.8, a)
    }
    arms.flush()
    wheels.push(rotor)
  }
  for (let i = 0; i < 3; i++) {
    const [, , x, z] = places[i + 5],
      lot = city.plots[i],
      rot = i === 2 ? -PI / 2 : 0
    const X = x + 22 * sin(-rot),
      Z = z - 22 * cos(rot)
    if (lot.open && s.day >= lot.open) {
      house(
        X,
        Z,
        18 + lot.plan * 6,
        lot.plan + 1,
        rot,
        ['', 'M A R E A   I', 'M A R E A   I I', 'M A R E A   I I I'][i + 1],
        lot.plan,
      )
    } else {
      B(0xc7af81, X, 0.1, Z, 23, 0.18, 27)
      if (lot.plan) {
        const floors = Math.min(
          lot.plan + 1,
          Math.max(1, 1 + Math.floor((lot.plan * 2 - (lot.open - s.day)) * 0.8)),
        )
        for (let j = 0; j < floors; j++) {
          B(0xb0a592, X, 3.18 * j + 3.2, Z, 19, 0.38, 15)
          for (const a of [-8, 0, 8])
            for (const b of [-6, 6]) B(0xa49887, X + a, 3.18 * j + 1.6, Z + b, 0.63, 3.22, 0.71)
        }
        B(0xffab24, X + 6, 9, Z, 1.13, 18, 1.13)
        B(0xffab24, X, 17, Z, 24, 1.11, 1.05)
        B(0x303e44, X - 10, 14, Z, 0.14, 6, 0.16)
      }
      for (const side of [-1, 1])
        P(
          'pole',
          wood,
          x - 10.6 * sin(rot) + side * 3 * cos(rot),
          1.37,
          z - 10.6 * cos(rot) - side * 3 * sin(rot),
          0.166,
          2.74,
          0.166,
        )
      sign(
        scene,
        lot.plan ? 'İNŞAAT' : lot.paid ? 'M A R E A' : 'SATILIK',
        x - 10.4 * sin(rot),
        2.49,
        z - 10.4 * cos(rot),
        7.62,
        rot,
        lot.paid ? '#226356' : '#a74729',
      )
    }
  }
  for (let j = 0; j < 150; j++) {
    const x = R() * 700 - 350,
      z = -296 - 82 * R(),
      h = R() * 29 + 9
    P('rock', 0x678058, x, h * 0.09, z, 69, h * 1.87, 65)
    for (let k = 0; k < 4; k++) B(white, x + R() * 23, h * 0.77 + k * 1.19, z + 14, 8, 5.45, 6)
  }
  for (let j = 0; j < 18; j++) P('rock', 0x79855d, 400 * R() - 200, 0, 198 + R() * 65, 86, 32 + R() * 61, 80)
  for (let i = 0; i < 7; i++) {
    let x = 27 + 16 * i
    B(wood, x, 0.09, 31, 2, 0.33, 34)
    for (const v of [21, 33]) {
      P('oval', white, x + 4, 0.22, v, 4, 2, 10)
      B(white, x + 4, 1.34, v, 3, 0.96, 4)
      B(window, x + 4, 1.72, v, 3.05, 0.42, 4.14)
      P('pole', white, x + 4, 7, v, 0.14, 14, 0.14)
    }
  }
  sign(scene, 'M A R İ N A', 71, 3.12, 14, 8, PI)
  for (const x of [67.2, 74.8]) P('pole', wood, x, 1.62, 14.15, 0.23, 3.24, 0.23)
  flush()
  return wheels
}
const cityPaint = (s) => (town(s).visits === 1023 ? 0xb97430 : 0x0c8786)
export function buildTown(canvas, s, mode) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  })
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(60, 1, 0.13, 1100)
  const sky = horizon(scene, mode, true)
  scene.fog.density = 0.0039
  const water = seafront(scene, mode)
  const wheels = architecture(scene, s, mode)
  const light = scene.children.find((o) => o.isDirectionalLight)
  light.position.set(136, 197, 94)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  light.castShadow = true
  light.shadow.mapSize.set(2048, 2048)
  light.target.position.set(0, 0, -111)
  scene.add(light.target)
  Object.assign(light.shadow.camera, { left: -217, right: 217, bottom: -207, top: 207, near: 0.5, far: 620 })
  light.shadow.camera.updateProjectionMatrix()
  light.shadow.bias = -0.00034
  light.shadow.normalBias = 0.055
  scene.traverse((o) => {
    if (o.isInstancedMesh) {
      o.castShadow = true
      o.receiveShadow = true
    }
  })
  const yacht = launch(scene, { index: 0, guests: 0, mods: [0], yacht: vessel(s) })
  yacht.position.set(70, 0, 19)
  yacht.rotation.y = PI
  const crowd = []
  for (let i = 0; i < 15; i++) {
    const person = new T.Group(),
      parts = batch(person)
    const skin = [0x93583e, 0xdf9e68, 0xdaa181][i % 3]
    parts.part('oval', skin, 0, 1.64, 0, 0.32, 0.41, 0.36)
    parts.part('oval', 0x4e392d, 0, 1.74, 0, 0.34, 0.284, 0.37)
    parts.part('oval', [0xcc4040, 0xfaf3e8, 0x258b91, 0xe2b142][i % 4], 0, 1.156, 0, 0.48, 0.78, 0.38)
    for (const side of [-1, 1]) parts.part('pole', skin, side * 0.264, 1.105, 0, 0.116, 0.68, 0.128)
    parts.flush()
    const legs = [-1, 1].map((side) =>
      mesh(
        person,
        new T.BoxGeometry(0.155, 0.79, 0.18).translate(0, -0.394, 0),
        new T.MeshLambertMaterial({ color: 0x274869 }),
        side * 0.123,
        0.82,
        0,
      ),
    )
    scene.add(person)
    crowd.push({ person, legs })
  }
  const traffic = []
  for (let j = 0; j < 2; j++) {
    const loop = [10, 13, 16, 17, 18, 15, 12, 11, 10]
    const circuit = pathFor(j ? loop.slice().reverse() : loop, 4.85)
    for (let i = 0; i < 4; i++) {
      const g = new T.Group(),
        a = batch(g)
      const color = [0xffb729, 0x295574, 0xf7eece, 0xb73d32][i]
      a.part('block', color, 0, 0.611, 0, 1.79, 0.62, 3.91)
      a.part('block', 0x233844, 0, 1.11, 0.15, 1.6, 0.51, 2.41)
      a.part('block', color, 0, 1.422, 0.15, 1.68, 0.126, 2.42)
      for (const x of [-1.21, 1.21]) a.part('pole', 0x151f22, 0, 0.37, x, 0.68, 1.87, 0.68, 0, 0, PI / 2)
      for (const x of [-0.68, 0.68]) a.part('light', 0xffedbb, x, 0.69, -1.97, 0.34, 0.16, 0.06)
      a.flush()
      scene.add(g)
      traffic.push({ g, circuit, bias: i * 0.25 + 0.06 + j * 0.14 })
    }
  }
  const car = roadster(scene, cityPaint(s), mode === 2)
  const rider = new T.Group(),
    ra = batch(rider)
  ra.part('oval', 0xfff3ed, 0.47, 1.128, 0.174, 0.54, 0.62, 0.39)
  ra.part('oval', 0xac6542, 0.47, 1.481, 0.131, 0.34, 0.42, 0.337)
  ra.part('oval', 0x622e1f, 0.47, 1.517, 0.18, 0.39, 0.433, 0.367)
  ra.part('pole', 0xf6dfbc, 0.47, 1.707, 0.118, 0.579, 0.063, 0.58)
  ra.part('oval', 0xffead9, 0.47, 1.762, 0.118, 0.377, 0.269, 0.377)
  ra.flush()
  car.add(rider)
  const marker = new T.Group()
  mesh(marker, new T.OctahedronGeometry(0.93), new T.MeshBasicMaterial({ color: 0xffcf6f }), 0, 0, 0)
  mesh(marker, new T.TorusGeometry(1.31, 0.065, 6, 40), new T.MeshBasicMaterial({ color: 0xffe0a3 }), 0, 0, 0)
  scene.add(marker)
  let w = 0,
    h = 0,
    framing
  function paint(t, state, view, parked, stop) {
    const framed = parked && stop === 0
    if (w !== innerWidth || h !== innerHeight || framing !== framed) {
      framing = framed
      w = innerWidth
      h = innerHeight
      camera.aspect = w / h
      camera.fov = w < h ? 68 : 54
      camera.clearViewOffset()
      if (framed) camera.setViewOffset(w, h, w < h ? 0 : Math.min(179, w * 0.22), w < h ? h * 0.163 : 0, w, h)
      renderer.setPixelRatio(Math.min(devicePixelRatio, Math.sqrt(1170000 / (w * h)), 1.65))
      renderer.setSize(w, h, false)
    }
    const { x, z, yaw } = state,
      sn = sin(yaw),
      cs = cos(yaw)
    rider.visible = !!state.vip
    car.position.set(x, 0, z)
    car.rotation.y = -yaw
    crowd.forEach(({ person, legs }, i) => {
      const side = i % 2 ? 1 : -1
      person.position.set(
        (((i * 43 + t * (1 + (i % 3) * 0.17)) % 288) - 144) * side,
        0.155,
        i % 2 ? 9.64 : 12.9,
      )
      person.rotation.y = (side * PI) / 2
      legs[0].rotation.x = 0.41 * sin(t * 4 + i)
      legs[1].rotation.x = -legs[0].rotation.x
    })
    for (const a of traffic) {
      const u = sample(a.circuit, (t * 9 + a.bias * a.circuit.len) % a.circuit.len)
      a.g.position.set(u.x, 0, u.z)
      a.g.rotation.y = -u.yaw
    }
    wheels.forEach((o, i) => (o.rotation.x = t * 0.38 + i))
    water.value = t
    yacht.position.y = 0.082 * sin(t * 1.52)
    marker.visible = !parked
    marker.position.set(places[stop][2], 3.75 + 0.24 * sin(t * 2), places[stop][3])
    marker.rotation.y = -yaw
    marker.children[0].rotation.y = t
    const hood = view === 1,
      aerial = view === 2,
      portrait = w < h
    const d = hood ? -0.82 : aerial ? 13 : framed ? 10.5 : portrait ? 8.67 : 8.6
    const y = hood ? 1.44 : aerial ? 19 : portrait ? 3.78 : 3.32
    camera.position.set(x - d * sn, y, z + d * cs)
    camera.lookAt(x + sn * 7, hood ? 1.29 : aerial ? 0.62 : 2.22, z - cs * 7)
    if (parked && stop !== 0) {
      const a = [0, PI, PI / 2, -PI / 2, 0, 0, 0, -PI / 2, 0, PI / 2][stop]
      const X = places[stop][2],
        Z = places[stop][3]
      const lotView = stop >= 5 && stop <= 7
      camera.position.set(
        X + cos(a) * 6.3 + sin(a) * (lotView ? 10 : 5),
        lotView ? 6.28 : 4.8,
        Z - sin(a) * 6.3 + cos(a) * (lotView ? 10 : 5),
      )
      camera.lookAt(X - sin(a) * 12, portrait ? 1.24 : 4, Z - cos(a) * 12)
    }
    renderer.render(scene, camera)
  }
  return {
    paint,
    dispose() {
      sky.dispose()
      scene.traverse((m) => {
        m.shadow?.dispose()
        if (m.isInstancedMesh) m.dispose()
        m.geometry?.dispose()
        m.material?.map?.dispose()
        m.material?.dispose()
      })
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
