import { profile, fit, measure } from './mobile.js'
import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { isles, target, focus, limits } from './voyage.js'
import { rand } from './engine.js'
const { PI, sin, cos } = Math,
  tau = PI * 2
const vertexShader = `
uniform mat4 textureMatrix;
varying vec4 uvp;
varying vec3 wp;
void main(){
 uvp=textureMatrix*vec4(position,1.);
 wp=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`
const noise = `
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 v){
 vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}`
export function horizon(scene, mode, city = false) {
  const tex = new T.TextureLoader().load('assets/materials.webp')
  tex.colorSpace = T.SRGBColorSpace
  const sunset = mode === 1,
    night = mode === 2
  const sun = new T.Vector3(sunset ? -0.19 : 0.24, sunset ? 0.155 : 0.38, -1).normalize()
  if (city) sun.set(1, night ? 0.23 : sunset ? 0.13 : 0.375, 0.21).normalize()
  const uniforms = {
    sun: { value: sun },
    mode: { value: mode },
    time: { value: 0 },
    pan: { value: tex },
    textureMatrix: { value: new T.Matrix4() },
  }
  const sky = new T.Mesh(
    new T.SphereGeometry(820, 48, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader,
      uniforms,
      fragmentShader: `
 varying vec3 wp;
 uniform float mode;
 uniform sampler2D pan;
 uniform vec3 sun;
 ${noise}
 void main(){
 vec3 d=normalize(wp-cameraPosition);
 float e=max(d.y,0.),h=max(dot(sun,d),0.);
 float u=abs(fract(atan(d.z,d.x)*.31831+.22)*2.-1.);
 vec3 land=texture2D(pan,vec2(.008+.984*u,.675+min(e,.31))).rgb;
 vec3 col=mix(vec3(.84,.85,.8),vec3(.035,.31,.7),smoothstep(.0,.53,e));
 if(mode>.5){
 col=mix(vec3(1.,.52,.22),vec3(.11,.145,.35),smoothstep(.05,.55,e));
 land=land*vec3(.9,.47,.42)+vec3(.05,.013,.025);
 }
 vec2 c=d.xz/(.12+e)*1.7;
 float cl=noise(c)*.56+noise(c*3.)*.27+noise(c*7.)*.17;
 col=mix(col,mode>.5?vec3(1.,.5,.3):vec3(1.),smoothstep(.53,.8,cl)*.66);
 if(mode>1.5){
 col=mix(vec3(.036,.086,.19),vec3(.003,.004,.035),smoothstep(.0,.6,e));
 land*=vec3(.055,.13,.25);
 vec2 stars=vec2(atan(d.x,d.z),asin(d.y))*290.;
 col+=smoothstep(.997,.9999,hash(floor(stars)))*(1.-smoothstep(.015,.33,length(fract(stars)-.5)));
 }
 col=mix(land,col,smoothstep(.118,.27,e));
 vec3 tint=mode>1.5?vec3(.56,.77,1.):mode>.5?vec3(1.,.57,.2):vec3(1.,.94,.73);
 col+=tint*((mode>1.5?.12:.42)*pow(h,15.)+.57*pow(h,450.)+3.*smoothstep(.99955,.9998,h));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`,
    }),
  )
  scene.add(sky)
  const fragmentShader = `
 varying vec3 wp;
 varying vec4 uvp;
 uniform sampler2D tDiffuse;
 uniform vec3 sun,boat;
 uniform float time,mode,velocity;
 uniform vec3 banks[10];
 ${noise}
 void main(){
 vec2 v=wp.xz;
 vec3 eye=normalize(cameraPosition-wp);
 float dst=distance(wp,cameraPosition);
 float shore=190.;
 for(int i=0;i<10;i++){shore=min(shore,distance(banks[i].xy,v)-banks[i].z);}
 float wave=noise(v*.44+time*.45);
 vec2 p=v*1.3+wave;
 vec2 n=vec2(sin(p.x*2.7+time+p.y*.36)+sin(p.y*5.1-time*1.6),sin(p.y*2.2+time)+sin(p.x*4.7-time*1.3+p.y*4.1))*.52;
 n+=vec2(noise(p*4.+time),noise(p*4.-time))-.5;
 n*=1.-.97*smoothstep(38.,148.,dst);
 vec3 normal=normalize(vec3(n.x*.121,1.,n.y*.142));
 float fres=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
 vec2 st=uvp.xy/uvp.w+n*vec2(.008,.018);
 vec3 reflected=texture2D(tDiffuse,clamp(st,.001,.999)).rgb;
 vec3 col=mix(vec3(.003,.415,.435),vec3(.004,.112,.22),smoothstep(4.,65.,shore+wave*7.));
 col+=wave*n.y*.038;
 float edge=1.-smoothstep(-1.,3.5,shore+wave*2.);
 col=mix(col,vec3(.58,.87,.72),edge*wave);
 if(mode>.5)col*=vec3(.61,.46,.56);
 if(mode>1.5)col*=vec3(.18,.3,.46);
 col=mix(col,reflected,.095+.69*fres);
 float spec=max(dot(reflect(-eye,normal),sun),0.);
 col+=(mode>1.5?vec3(.41,.71,1.):mode>.5?vec3(1.,.47,.17):vec3(1.,.94,.76))*(.19*pow(spec,45.)+3.1*pow(spec,430.));
 vec2 local=vec2(dot(v-boat.xy,vec2(cos(boat.z),sin(boat.z))),dot(v-boat.xy,vec2(-sin(boat.z),cos(boat.z))));
 float beam=abs(local.x),z=local.y;
 float wake=(1.-smoothstep(.05,.8+.07*max(z,0.),abs(beam-(1.25+.34*z))))*smoothstep(-2.,1.,z)*(1.-smoothstep(2.,18.,z));
 wake+=smoothstep(2.7,3.7,z)*(1.-smoothstep(1.,14.,z))*(1.-smoothstep(.3,2.5,beam));
 float foam=noise(local*4.+vec2(time,-time*5.));
 col=mix(col,mode>1.5?vec3(.02,.93,.92):vec3(.83,.96,.93),min(1.,wake*(foam+.17)*velocity));
 col*=.61+.39*smoothstep(.46,1.,length(local/vec2(2.6,5.)));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`
  const sea = new Reflector(new T.PlaneGeometry(1450, 1450), {
    textureWidth: 512,
    textureHeight: 512,
    multisample: 0,
    clipBias: 0.002,
    shader: {
      vertexShader,
      fragmentShader,
      uniforms: {
        sun: { value: sun },
        mode: { value: mode },
        textureMatrix: { value: new T.Matrix4() },
        time: { value: 0 },
        tDiffuse: { value: null },
        color: { value: null },
        banks: { value: isles.map(([x, z, r]) => new T.Vector3(x, z, r)) },
        velocity: { value: 0 },
        boat: { value: new T.Vector3() },
      },
    },
  })
  sea.rotation.x = -PI / 2
  if (!city) scene.add(sea)
  const l = new T.DirectionalLight(night ? 0xb6ceff : sunset ? 0xffbf83 : 0xffefd2, night ? 1.1 : 2.25)
  l.position.set(-0.5, 0.85, -0.45)
  scene.add(
    l,
    new T.HemisphereLight(night ? 0x719ed9 : sunset ? 0xffd8ce : 0xf8fbff, 0x9fc0cc, night ? 0.68 : 1.8),
  )
  scene.fog = new T.FogExp2(night ? 0x263459 : sunset ? 0xeeb393 : 0xc9e6f0, 0.0033)
  return {
    update(r, t) {
      const u = sea.material.uniforms
      u.time.value = t
      u.boat.value.set(r.x, r.z, r.yaw)
      u.velocity.value = r.speed / 11
    },
    dispose() {
      sea.dispose()
      tex.dispose()
    },
  }
}
// Batch static rocks, pines, houses and fittings by primitive type.
export function batch(parent) {
  const geometries = {
    block: new T.BoxGeometry(),
    rock: new T.DodecahedronGeometry(0.5),
    cone: new T.ConeGeometry(0.5, 1, 8),
    pole: new T.CylinderGeometry(0.5, 0.5, 1, 14),
    oval: new T.SphereGeometry(0.5, 16, 10),
    light: new T.BoxGeometry(),
  }
  const list = {},
    tmp = new T.Object3D()
  function part(type, c, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    tmp.position.set(x, y, z)
    tmp.rotation.set(rx, ry, rz)
    tmp.scale.set(w, h, d)
    tmp.updateMatrix()
    ;(list[type] ??= []).push([tmp.matrix.clone(), new T.Color(c)])
  }
  function flush() {
    for (const [type, items] of Object.entries(list)) {
      const m = new T.InstancedMesh(
        geometries[type],
        type === 'light'
          ? new T.MeshBasicMaterial()
          : new T.MeshStandardMaterial({ roughness: 0.64, flatShading: type === 'rock' }),
        items.length,
      )
      items.forEach(([a, c], i) => {
        m.setMatrixAt(i, a)
        m.setColorAt(i, c)
      })
      parent.add(m)
    }
  }
  return { part, flush }
}
function coast(scene, index) {
  const { part, flush } = batch(scene)
  const night = index === 2
  let seed = 4
  const R = () => rand(++seed, 515)
  for (let k = 0; k < isles.length; k++) {
    const [x, z, r, h] = isles[k]
    const land = new T.CylinderGeometry(1, 1, 1, 56, 8, true)
    const pos = land.attributes.position
    const height = (a) => h * (1 - a * a) * 0.92
    for (let i = 0; i < pos.count; i++) {
      const a = 0.5 - pos.getY(i),
        u = pos.getX(i),
        v = pos.getZ(i)
      const reach = a * r * (1 + 0.046 * sin(u * 11 + v * 5) + 0.028 * sin(v * 19))
      pos.setXYZ(i, reach * u, height(a) + a * (R() - 0.57) * 1.3, reach * v)
    }
    land.computeVertexNormals()
    const mound = new T.Mesh(land, new T.MeshLambertMaterial({ color: 0x887d5c }))
    mound.position.set(x, 0, z)
    scene.add(mound)
    for (let j = 0; j < 92; j++) {
      const a = R() * tau,
        b = 0.86 + R() * 0.105
      part(
        'rock',
        [0xe9d7b9, 0xaea38d, 0x998979, 0xc9b49a][j % 4],
        x + r * b * sin(a),
        R() * 1.3,
        z + r * b * cos(a),
        r * 0.23,
        2 + R() * h * 0.38,
        r * 0.26,
        R(),
        R(),
        R(),
      )
    }
    for (let j = 0; j < 135; j++) {
      const a = R() * tau,
        b = 0.22 + R() * 0.67
      const X = x + r * b * sin(a),
        Z = z + r * b * cos(a),
        y = height(b),
        H = 2 + R() * 4
      if (k % 3 === 1 && X > x - 5 && Z > z - 5) continue
      part('pole', 0x624b34, X, y + 0.84, Z, 0.24, 2.7, 0.24)
      if (j % 4)
        part(
          'rock',
          [0x3a5b35, 0x526c3a, 0x697844, 0x345540][j % 4],
          X,
          y + 1.7,
          Z,
          H,
          H * 0.7,
          H * 0.87,
          0,
          a,
          0.22,
        )
      else part('cone', 0x20452d, X, y + H * 0.47, Z, 1.35, H * 1.7, 1.35)
    }
    if (k % 3 === 1) {
      for (let j = 0; j < 16; j++) {
        const X = x + (j % 4) * 6,
          Z = z + Math.floor(j / 4) * 5.2
        const y = height(Math.hypot(X - x, Z - z) / r) + 3 + R() * 2
        part('block', 0xffefd7, X, y - 4, Z, 5.95, 8, 5.3)
        part('block', 0xeee2c8, X, y, Z, 6.23, 0.27, 5.6)
        for (let u of [-1.7, 0, 1.7]) {
          part(
            night ? 'light' : 'block',
            night ? 0xffcb7a : 0x25536a,
            X + u,
            y - 1.6,
            Z + 2.66,
            0.9,
            1.55,
            0.08,
          )
          part(
            night ? 'light' : 'block',
            night ? 0xffcc81 : 0x25536a,
            X + 3,
            y - 1.6,
            Z + u,
            0.09,
            1.55,
            0.87,
          )
        }
        part('block', 0x4482a1, X, y - 1, Z + 3.26, 5.7, 0.13, 1.3, -0.16)
      }
    }
    if (k === 0 || k === 2 || k === 6) {
      const Y = height(0)
      part('pole', 0xffeed5, x, Y + 4, z, 4, 10, 4)
      part('pole', 0xb44935, x, Y + 6, z, 4.05, 1.35, 4.05)
      part('pole', 0x293847, x, Y + 9, z, 5.1, 0.55, 5.1)
      part('light', 0xffdc85, x, Y + 10.4, z, 2.22, 2.6, 2.22)
      part('cone', 0xaf3a2a, x, Y + 12.4, z, 4.2, 2, 4.2)
      for (let j = 0; j < 8; j++)
        part(
          'pole',
          0x2c3d4b,
          x + 1.5 * sin((j * PI) / 4),
          Y + 10.4,
          z + 1.5 * cos((j * PI) / 4),
          0.14,
          2.4,
          0.14,
        )
    }
  }
  // A timber landing with warm edge lights beside the home island.
  for (let i = 0; i < 20; i++) {
    const x = -38 + i * 1.02
    part('block', i % 2 ? 0x916444 : 0x996d49, x, 0.64, 121, 1, 0.32, 3.3)
    if (i % 4 === 0 || i === 19)
      for (let side of [-1, 1]) {
        part('pole', 0x563e2f, x, 0.31, 121 + side * 1.57, 0.32, 2.48, 0.32)
        part('light', 0xffdf9f, x, 1.59, 121 + side * 1.57, 0.31, 0.22, 0.31)
      }
  }
  for (let j = 0; j < 4; j++)
    part('pole', 0xf4eee0, -36 + (j % 2) * 5, 2.54, 119.56 + Math.floor(j / 2) * 3, 0.2, 4.14, 0.2)
  part('block', 0xf2dfba, -33.5, 4.59, 121, 6, 0.21, 4)
  for (let j = 0; j < 8; j++) part('block', 0x9b734b, -36.3 + 0.8 * j, 4.8, 121, 0.18, 0.21, 4.5)
  // Distant racing fleet
  for (let i = 0; i < 23; i++) {
    const u = (i * tau) / 23,
      x = sin(u) * 244,
      z = cos(u) * 244
    part('oval', 0xfff8e8, x, 0.7, z, 11, 2.2, 3, 0, u)
    part('pole', 0x324357, x, 7, z, 0.1, 14, 0.1)
    const sail = new T.BufferGeometry()
    sail.setAttribute(
      'position',
      new T.Float32BufferAttribute([0, 14, 0, -6, 2, 0, 0, 2, 1, 0.35, 12, 0, 0.35, 2, 0, 4, 2, 0.5], 3),
    )
    const cloth = new T.Mesh(
      sail,
      new T.MeshBasicMaterial({ color: i % 4 ? 0xfcf0d7 : 0xcb724f, side: T.DoubleSide }),
    )
    cloth.rotation.y = u
    cloth.position.set(x, 0, z)
    scene.add(cloth)
  }
  flush()
}
export function launch(scene, r) {
  const boat = new T.Group(),
    { part, flush } = batch(boat)
  scene.add(boat)
  const navy = r.yacht?.color || 0x102e44,
    cream = 0xfff3d6,
    teak = 0xc78648,
    leather = 0xae5630
  const slices = [
    [-4.65, 0.028],
    [-4.25, 0.44],
    [-3.1, 1.12],
    [-2.1, 1.43],
    [-1.05, 1.56],
    [1, 1.57],
    [3.36, 1.42],
    [3.62, 1.27],
  ]
  const curve = (z) => 0.83 + Math.max(0, -z - 1) * 0.09
  function skin(profile, color, mat = {}) {
    const v = [],
      ix = [],
      m = profile.length
    for (let i = 0; i < slices.length; i++) {
      const [z, w] = slices[i]
      for (let j = 0; j < m; j++) {
        const [x, y] = profile[j]
        v.push(w * x, curve(z) + y, z)
        if (i && j) {
          const b = i * m + j
          ix.push(b - m - 1, b - 1, b, b - m - 1, b, b - m)
        }
      }
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(v, 3))
    geo.setIndex(ix)
    geo.computeVertexNormals()
    boat.add(
      new T.Mesh(geo, new T.MeshStandardMaterial({ color, side: T.DoubleSide, roughness: 0.31, ...mat })),
    )
  }
  skin(
    [
      [-1, 0],
      [-0.99, -0.26],
      [-0.92, -0.73],
      [-0.68, -1.12],
      [0, -1.53],
      [0.68, -1.12],
      [0.92, -0.73],
      [0.99, -0.26],
      [1, 0],
    ],
    navy,
  )
  skin(
    [
      [-1, 0.01],
      [1, 0.01],
    ],
    teak,
  )
  for (let side of [-1, 1]) {
    skin(
      [
        [side * 0.82, 0.025],
        [side * 1.01, 0.025],
        [side * 1.01, -0.115],
      ],
      cream,
    )
    skin(
      [
        [side * 0.97, -0.52],
        [side * 0.965, -0.57],
      ],
      cream,
    )
    skin(
      [
        [side * 0.77, 0.034],
        [side * 0.8, 0.034],
      ],
      navy,
    )
    for (let j = 1; j <= 10; j++)
      skin(
        [
          [side * j * 0.071, 0.019],
          [side * (j * 0.071 + 0.009), 0.019],
        ],
        0x633824,
      )
  }
  part('block', navy, 0, 0.37, 3.5, 2.5, 0.88, 0.23)
  part('block', teak, 0, 0.47, 3.82, 2.43, 0.14, 0.57)
  for (let i = 0; i < 4; i++) part('block', 0x784325, 0, 0.547, 3.6 + i * 0.13, 2.4, 0.012, 0.016)
  for (const side of [-1, 1]) {
    part('block', cream, side * 1.17, 1.015, 0.68, 0.19, 0.43, 4.45)
    part('block', leather, side * 1.06, 1.02, 0.52, 0.055, 0.21, 3.16)
    part('pole', 0xbebfc0, side * 0.97, 1.485, -1.36, 0.045, 0.86, 0.045, 0.39)
    part('block', cream, side * 0.56, 1.22, 0.19, 0.81, 0.77, 0.21, 0.135)
    part('block', leather, side * 0.56, 1.22, 0.32, 0.7, 0.64, 0.065, 0.135)
    part('oval', cream, side * 0.56, 1.54, 0.26, 0.79, 0.27, 0.25)
    for (let j = 0; j < 3; j++) {
      part('pole', 0xc7d4d5, side * 1.25, 1.055, 0.65 + j, 0.043, 0.45, 0.043)
    }
    part('pole', 0xd3d5d5, side * 1.25, 1.28, 1.65, 0.054, 2.16, 0.054, PI / 2)
  }
  part('block', navy, 0, 1.15, -1.52, 2.35, 0.53, 0.49)
  part('block', 0x9b5c39, 0, 1.36, -1.25, 2.14, 0.19, 0.2)
  const glass = new T.Mesh(
    new T.BoxGeometry(2.23, 0.58, 0.035),
    new T.MeshPhongMaterial({ color: 0x66aabb, opacity: 0.57, transparent: true }),
  )
  glass.position.set(0, 1.575, -1.41)
  glass.rotation.x = 0.39
  boat.add(glass)
  part('pole', 0xd2dde0, 0, 1.838, -1.3, 0.055, 2.25, 0.055, 0, 0, PI / 2)
  // Driver, companion and aft sun lounge.
  for (let i = 0; i < (r.guests ? 2 : 1); i++) {
    const x = i ? -0.56 : 0.56,
      skin = 0xc88b62
    part('oval', i ? 0xc45939 : cream, x, 1.47, -0.15, 0.58, 0.74, 0.41)
    part('oval', skin, x, 1.94, -0.18, 0.295, 0.37, 0.32)
    part('oval', 0x47291a, x, 2.02, -0.145, 0.322, 0.26, 0.34)
    part('pole', i ? 0xedbe73 : navy, x, 2.095, -0.19, 0.47, 0.04, 0.45)
    part('oval', i ? 0xedbe73 : cream, x, 2.12, -0.18, 0.33, 0.2, 0.32)
    for (let f of [-1, 1]) part('oval', skin, x + f * 0.27, 1.447, -0.44, 0.126, 0.16, 0.64, -0.33)
  }
  part('block', cream, 0, 1.095, 1.48, 2.29, 0.38, 1.64)
  part('block', cream, 0, 1.304, 2.22, 2.32, 0.62, 0.22, 0.16)
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 0.375
    part('block', i % 2 ? cream : 0xf3dfc1, x, 1.04, 2.79, 0.36, 0.22, 0.92)
    part('block', leather, x, 1.306, 2.36, 0.344, 0.44, 0.055, 0.16)
  }
  part('pole', 0xcfc1ac, 1.05, 1.56, 3.36, 0.033, 1.49, 0.033)
  part('block', 0xbb3027, 1.26, 2.08, 3.59, 0.66, 0.39, 0.026, 0, -0.81)
  part('oval', 0xfff0cd, 1.26, 2.08, 3.63, 0.155, 0.155, 0.034, 0, -0.81)
  part('light', 0xfcaf52, 0, 0.79, 3.64, 2.33, 0.033, 0.035)
  if (r.mods[0]) for (let side of [-1, 1]) part('block', 0x1b797c, 0.8 * side, 1.24, 2.66, 0.62, 0.18, 0.52)
  if (r.yacht?.premium) {
    for (const side of [-1, 1])
      for (const z of [-0.88, 1.06]) part('pole', 0xdddccc, side * 1.17, 1.84, z, 0.054, 1.96, 0.054)
    part('block', navy, 0, 2.83, 0.1, 2.68, 0.12, 2.51)
    part('block', cream, 0, 2.92, 0.1, 2.72, 0.08, 2.57)
    if (r.yacht.premium > 1000) {
      part('pole', cream, 0, 3.16, 0.62, 0.48, 0.52, 0.48)
      part('block', navy, 0, 3.45, 0.62, 1.12, 0.16, 0.32)
      part('light', 0xfaca64, 0, 3.58, 0.62, 0.21, 0.12, 0.21)
    }
  }
  const label = document.createElement('canvas')
  label.width = 512
  label.height = 92
  const c = label.getContext('2d')
  c.font = 'bold 71px Georgia, serif'
  c.fillStyle = '#ffedbb'
  c.textAlign = 'center'
  c.fillText('M A R E A', 256, 72)
  const logo = new T.Mesh(
    new T.PlaneGeometry(1.69, 0.32),
    new T.MeshBasicMaterial({ map: new T.CanvasTexture(label), transparent: true }),
  )
  logo.position.set(0, 0.64, 3.632)
  boat.add(logo)
  flush()
  return boat
}
function shoal(scene) {
  const group = new T.Group(),
    { part, flush } = batch(group)
  for (let i = -1; i < 2; i++) {
    const x = i * 2,
      y = i ? -0.7 : 0,
      z = i ? -1 : 0
    part('oval', 0x607785, x, y, z, 2.69, 0.72, 0.69)
    part('oval', 0xbbced3, x, y - 0.159, z, 2.34, 0.48, 0.66)
    part('oval', 0x748d9d, x + 1.31, y - 0.07, z, 0.9, 0.22, 0.29)
    part('cone', 0x425969, x - 0.16, y + 0.5, z, 0.43, 0.64, 0.12, 0, 0, 0.34)
    part('oval', 0x4d6274, x - 1.35, y - 0.038, z, 0.64, 0.15, 1.04)
    part('oval', 0x1b252e, x + 0.94, y + 0.08, z + 0.238, 0.065, 0.072, 0.065)
    for (const side of [-1, 1])
      part('oval', 0x4d6274, x + 0.18, y - 0.27, z + 0.44 * side, 0.28, 0.22, 0.83, 0.43 * side, -0.36 * side)
  }
  flush()
  scene.add(group)
  return group
}
export function bay(canvas, r) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: profile.shadow > 0,
    alpha: false,
    powerPreference: profile.fps === 60 ? 'high-performance' : 'low-power',
  })
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(58, 1, 0.14, 1200)
  const water = horizon(scene, r.index)
  coast(scene, r.index)
  const boat = launch(scene, r),
    dolphins = shoal(scene)
  const ring = new T.Group()
  const gold = new T.MeshBasicMaterial({ color: 0xffca5b })
  const track = new T.Mesh(new T.TorusGeometry(10, 0.12, 6, 80), gold)
  track.rotation.x = PI / 2
  ring.add(track)
  const { part, flush } = batch(ring)
  for (let i = 0; i < 8; i++) {
    const x = 10 * sin((i * PI) / 4),
      z = 10 * cos((i * PI) / 4)
    part('pole', 0xf47b26, x, 0.57, z, 0.68, 1.26, 0.68)
    part('pole', 0xfff8da, x, 0.72, z, 0.7, 0.34, 0.7)
    part('light', 0xffca5b, x, 1.29, z, 0.23, 0.24, 0.23)
  }
  flush()
  scene.add(ring)
  const banner = new T.Mesh(new T.OctahedronGeometry(1.28), gold)
  ring.add(banner)
  const spray = new T.BufferGeometry(),
    data = new Float32Array(240 * 3)
  spray.setAttribute('position', new T.BufferAttribute(data, 3))
  const drops = new T.Points(
    spray,
    new T.PointsMaterial({
      size: 0.06,
      color: r.index === 2 ? 0x4ef6ed : 0xf8ffff,
      transparent: true,
      opacity: 0.66,
      depthWrite: false,
    }),
  )
  drops.frustumCulled = false
  boat.add(drops)
  let w = 0,
    h = 0,
    framing
  function paint(t, view, reduced) {
    const framed = ['ready', 'choice', 'done'].includes(r.phase)
    if (w !== innerWidth || h !== innerHeight || framing !== r.phase) {
      framing = r.phase
      w = innerWidth
      h = innerHeight
      cam.aspect = w / h
      cam.fov = cam.aspect < 0.7 ? 69 : 55
      cam.clearViewOffset()
      if (framed) {
        if (w / h < 1) cam.setViewOffset(w, h, 0, h * 0.175, w, h)
        else cam.setViewOffset(w, h, Math.min(w * 0.23, 193), 0, w, h)
      } else if (r.phase === 'photo' && h <= 520 && w > h)
        cam.setViewOffset(w, h, Math.min(w * 0.2, 133), 0, w, h)
      fit(renderer, w, h)
    }
    const shake = reduced ? 0 : 1
    boat.position.set(r.x, 0.044 * sin(t * 2.5) * shake, r.z)
    boat.rotation.order = 'YXZ'
    boat.rotation.set(
      (r.speed * 0.004 + sin(2.3 * t) * 0.009) * shake,
      -r.yaw,
      (-r.turn * 0.13 + sin(t * 1.7) * 0.02) * shake,
    )
    const stop = target(r) || r.path.at(-1)
    ring.position.set(stop[0], 0.18 + 0.055 * sin(t * 2), stop[1])
    banner.position.y = 4.4 + sin(t * 2) * 0.48
    banner.rotation.y = t
    ring.visible = r.phase !== 'photo' && r.phase !== 'done'
    water.update(r, t)
    drops.visible = r.speed > 0.9 && r.phase === 'sail'
    if (drops.visible) {
      for (let i = 0; i < 240; i++) {
        const age = (t * 1.68 + i * 0.618) % 1
        data[i * 3] = (i % 2 ? 1 : -1) * (1.35 + age * (1.6 + rand(i, 449) * 2.8))
        data[i * 3 + 1] = 0.14 + age * (1 - age) * rand(i, 21) * r.speed * 0.32
        data[i * 3 + 2] = age * (5 + r.speed * 0.23) - 0.25 + rand(i, 17) * 1.44
      }
      spray.attributes.position.needsUpdate = true
    }
    const sn = sin(r.yaw),
      cs = cos(r.yaw)
    dolphins.visible = r.phase === 'photo'
    if (dolphins.visible) {
      const u = focus(r)
      dolphins.position.set(stop[0] + u * 4.3 * cs, 2.2 - u * u * 3.35, stop[1] + u * 4.3 * sn)
      dolphins.rotation.set(0, -r.yaw, -u * 0.99, 'YXZ')
      cam.position.set(stop[0] - sn * 13, 2.75, stop[1] + cs * 13)
      cam.lookAt(stop[0], 1.57, stop[1])
    } else {
      const deck = view === 1 && !framed,
        wide = view === 2 && !framed
      const d = deck ? -1.73 : wide ? 19 : framed ? 14 : cam.aspect < 0.7 ? 11.4 : 12
      const alt = deck ? 2.16 : wide ? 20 : 5.45
      cam.position.set(r.x - sn * d, alt, r.z + cs * d)
      cam.lookAt(r.x + sn * 6, deck ? 1.58 : wide ? 0.66 : cam.aspect < 0.7 ? 1.92 : 2.15, r.z - cs * 6)
    }
    measure(renderer)
    renderer.render(scene, cam)
    return cam.view?.enabled ? cam.view.offsetX / w : 0
  }
  return {
    paint,
    dispose() {
      water.dispose()
      scene.traverse((m) => {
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
