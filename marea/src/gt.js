import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
const { PI, sin, cos } = Math
// The cabin, fenders and rocker panels use separate longitudinal profiles.
function skin(rows, mat) {
  const v = [],
    idx = [],
    stride = 36
  const paths = Array.from({ length: stride }, (_, i) => {
    const a = (i * PI * 2) / stride,
      x = Math.sign(cos(a)) * Math.pow(Math.abs(cos(a)), 0.62),
      y = Math.sign(sin(a)) * Math.pow(Math.abs(sin(a)), 0.56)
    return new T.CatmullRomCurve3(
      rows.map(
        ([z, w, b, t]) => new T.Vector3(w * x * (1 - 0.07 * Math.max(0, y)), b + ((t - b) * (y + 1)) / 2, z),
      ),
    )
  })
  for (let j = 0; j <= 48; j++)
    for (let i = 0; i < stride; i++) {
      const p = paths[i].getPoint(j / 48)
      v.push(...p.toArray())
      const k = j * stride + i,
        l = j * stride + ((i + 1) % stride)
      if (j > 0) idx.push(k - stride, l - stride, k, k, l - stride, l)
      if (j === 0 && i > 0 && i < stride - 1) idx.push(0, i + 1, i)
      if (j === 48 && i > 0 && i < stride - 1) idx.push(k - i, k, k + 1)
    }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(v, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return new T.Mesh(g, mat)
}
function enamel(c, night, power = 1) {
  const m = new T.MeshPhongMaterial({ color: c, shininess: 77, specular: 0xb6d1dd })
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
 vec3 vR=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
 float f=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
 float h=vR.y+.05*sin(11.*vR.x+4.*vR.z);
 vec3 sky=mix(vec3(.012,.022,.038),vec3(.32,.56,.79),smoothstep(-.02,.3,h));
 sky+=vec3(.79,.87,.95)*exp(-pow(abs(h-.132)*12.,2.))*(.43+.45*sin(10.*vR.z));
 sky+=vec3(.98,.86,.67)*smoothstep(.979,1.,abs(sin(vR.x*6.4+vR.z*2.54)))*smoothstep(.12,.6,h);
 outgoingLight+=sky*(.13+f*.95)*${(power * (night ? 0.48 : 1)).toFixed(2)};
 #include <opaque_fragment>`,
    )
  }
  m.customProgramCacheKey = () => String(power) + night
  return m
}
export function grantour(scene, paint, night, brand) {
  const car = new T.Group(),
    body = new T.Group()
  car.add(body)
  scene.add(car)
  const black = new T.MeshPhongMaterial({ color: 0x10141b }),
    trim = enamel(0xa6a9b0, night, 0.86),
    rubber = new T.MeshLambertMaterial({ color: 0x111215 }),
    shell = enamel(paint, night),
    glass = enamel(0x061324, night, 1.46)
  const light = (c) => new T.MeshBasicMaterial({ color: c }),
    reverse = light(0x394552),
    red = light(0xe8292b),
    brakes = light(0x7f0f18),
    white = light(0xe7fcff),
    flash = [light(0x75210c), light(0x75210c)]
  const put = (g, geo, m, x, y, z) => {
    const b = new T.Mesh(geo, m)
    b.position.set(x, y, z)
    g.add(b)
    return b
  }
  const box = (x, y, z, w, h, d, m, r = 0.019) => put(body, new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z)
  const tube = (coords, r, m) =>
    put(
      body,
      new T.TubeGeometry(new T.CatmullRomCurve3(coords.map((v) => new T.Vector3(...v))), 24, r, 8, false),
      m,
      0,
      0,
      0,
    )
  body.add(
    skin(
      [
        [-2.322, 0.758, 0.233, 0.67],
        [-2.191, 0.935, 0.19, 0.823],
        [-1.59, 1.011, 0.18, 0.943],
        [-1.06, 0.984, 0.2, 0.97],
        [-0.3, 0.965, 0.19, 0.971],
        [0.67, 0.987, 0.19, 1],
        [1.39, 1.079, 0.204, 1.079],
        [2.006, 1.042, 0.228, 1.038],
        [2.271, 0.914, 0.297, 0.984],
      ],
      shell,
    ),
  )
  body.add(
    skin(
      [
        [-1.29, 0.766, 0.84, 0.94],
        [-1.04, 0.824, 0.831, 1.076],
        [-0.456, 0.799, 0.84, 1.402],
        [0.02, 0.782, 0.85, 1.497],
        [0.609, 0.795, 0.878, 1.476],
        [1.186, 0.848, 0.868, 1.319],
        [1.918, 0.854, 0.891, 1.019],
      ],
      glass,
    ),
  )
  box(0, 0.712, 2.269, 1.788, 0.384, 0.116, black, 0.091)
  box(0, 0.396, 2.258, 1.804, 0.163, 0.102, black)
  box(0, 0.427, -2.314, 1.499, 0.342, 0.048, black)
  box(0, 0.592, 2.321, 0.67, 0.173, 0.029, trim)
  brand(body, '48  MRA  27', 0, 0.595, 2.343, 0.639, 0, '#0b1a21')
  box(0, 1.385, 0.978, 0.57, 0.035, 0.084, brakes)
  tube(
    [
      [-0.949, 0.971, 2.126],
      [-0.74, 1.025, 2.221],
      [0, 1.009, 2.265],
      [0.74, 1.025, 2.221],
      [0.949, 0.971, 2.126],
    ],
    0.026,
    black,
  )
  tube(
    [
      [-0.95, 0.841, 2.185],
      [-0.753, 0.849, 2.327],
      [0, 0.814, 2.338],
      [0.753, 0.849, 2.327],
      [0.95, 0.841, 2.185],
    ],
    0.023,
    red,
  )
  const wheels = []
  for (const s of [-1, 1]) {
    const band = (points, r, m) =>
      tube(
        points.map(([x, y, z]) => [x * s, y, z]),
        r,
        m,
      )
    band(
      [
        [0.782, 0.937, -1.18],
        [0.762, 1.086, -0.92],
        [0.697, 1.36, -0.403],
        [0.647, 1.46, 0.24],
        [0.681, 1.404, 0.801],
        [0.83, 1.051, 1.738],
      ],
      0.039,
      shell,
    )
    band(
      [
        [0.827, 0.948, -1.14],
        [0.859, 0.977, 0.303],
        [0.861, 1.008, 1.28],
        [0.835, 1.055, 1.742],
      ],
      0.014,
      trim,
    )
    band(
      [
        [0.833, 1.012, 0.887],
        [0.725, 1.292, 0.775],
        [0.666, 1.425, 0.64],
      ],
      0.047,
      shell,
    )
    band(
      [
        [0.84, 0.973, -1.21],
        [0.617, 0.951, -1.59],
        [0.509, 0.867, -2.073],
      ],
      0.019,
      trim,
    )
    band(
      [
        [0.397, 0.763, -2.229],
        [0.758, 0.777, -2.192],
        [0.926, 0.751, -1.972],
      ],
      0.045,
      white,
    )
    band(
      [
        [0.372, 0.751, 2.346],
        [0.69, 0.768, 2.342],
        [0.916, 0.785, 2.269],
        [1.011, 0.797, 1.998],
      ],
      0.041,
      brakes,
    )
    band(
      [
        [0.717, 0.694, 2.338],
        [0.864, 0.721, 2.298],
        [0.94, 0.748, 2.226],
      ],
      0.024,
      flash[s > 0 ? 1 : 0],
    )
    box(.63*s,.587,2.346,.23,.043,.043,reverse)
    box(0.975 * s, 0.246, 0, 0.12, 0.099, 2.053, black)
    box(0.984 * s, 0.854, 0.424, 0.054, 0.047, 0.267, trim)
    box(0.913 * s, 1.011, -0.773, 0.367, 0.053, 0.092, black)
    box(1.103 * s, 1.079, -0.766, 0.253, 0.142, 0.277, shell, 0.068)
    box(1.103 * s, 1.078, -0.632, 0.212, 0.092, 0.026, glass)
    for (let k = 0; k < 2; k++) {
      const x = s * (0.61 + k * 0.171)
      put(body, new T.CylinderGeometry(0.088, 0.085, 0.178, 20), trim, x, 0.336, 2.269).rotation.x = PI / 2
      put(body, new T.CircleGeometry(0.066, 20), black, x, 0.336, 2.362)
    }
    for (const z of [-1.37, 1.392]) {
      const hub = new T.Group(),
        rolling = new T.Group()
      car.add(hub)
      hub.add(rolling)
      hub.position.set(s * 0.964, 0.391, z)
      const cyl = (x, r, d, m) =>
        (put(rolling, new T.CylinderGeometry(r, r, d, 32), m, x, 0, 0).rotation.z = PI / 2)
      cyl(0, 0.368, 0.273, rubber)
      cyl(s * 0.143, 0.281, 0.027, trim)
      cyl(s * 0.164, 0.255, 0.022, black)
      // One draw per wheel for the paired spokes. Calipers turn with steering only.
      const spokes=new T.InstancedMesh(new T.BoxGeometry(.021,.216,.023),trim,10)
      const blade=new T.Object3D()
      for(let j=0;j<10;j++){
        const a=Math.floor(j/2)*2*PI/5+(j%2?1:-1)*.133
        blade.position.set(s*.186,.143*cos(a),.143*sin(a))
        blade.rotation.x=a+(j%2?1:-1)*.092
        blade.updateMatrix()
        spokes.setMatrixAt(j,blade.matrix)
      }
      rolling.add(spokes)
      put(hub,new T.BoxGeometry(.016,.15,.068),red,s*.17,0,.172)
      cyl(s * 0.199, 0.073, 0.031, shell)
      wheels.push({ hub, rolling, front: z < 0 })
    }
  }
  for (let i = -3; i <= 3; i++) box(i * 0.123, 0.304, 2.29, 0.023, 0.149, 0.103, black)
  if(paint===0xb52329){
    // A double-post rear wing, splitter and dark sill blades for the GT S.
    for(const x of [-.61,.61]){
      box(x,1.13,1.98,.055,.28,.11,black)
      box(x*1.55,.25,0,.084,.072,2.38,black)
    }
    box(0,1.29,1.98,1.82,.06,.24,black)
    box(0,.18,-2.25,1.78,.054,.26,black)
  }
  const shadow = put(
    car,
    new T.PlaneGeometry(3.93, 6.32),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 v;void main(){float d=length(max(abs(v-.5)-vec2(.21,.29),0.));gl_FragColor=vec4(.004,.009,.014,.74*(1.-smoothstep(.02,.19,d)));}',
    }),
    0,
    0.048,
    0,
  )
  shadow.rotation.x = -PI / 2
  if (night) {
    const l = new T.SpotLight(0xfff2cc, 155, 32, 0.581, 0.68, 1.2)
    l.position.set(0, 0.843, -2.4)
    l.target.position.set(0, 0.08, -11)
    car.add(l, l.target)
  }
  return {
    car,
    drive(state, t, dt) {
      const k = 1 - Math.exp(-dt * 9)
      for (const { hub, rolling, front } of wheels) {
        rolling.rotation.x = -(state.wheel || 0)
        if (front) hub.rotation.y += (-(state.steering || 0) - hub.rotation.y) * k
      }
      body.rotation.z += ((state.roll || 0) - body.rotation.z) * k
      body.rotation.x += ((state.braking ? -0.022 : 0) - body.rotation.x) * k
      reverse.color.set(state.reverse?0xf2ffff:0x394552)
      brakes.color.set(state.braking ? 0xff3822 : night ? 0xff161a : 0xab121e)
      flash.forEach((m, i) =>
        m.color.set(state.signal === (i ? 1 : -1) && t % 0.64 < 0.347 ? 0xffb31c : 0x6d1e17),
      )
    },
  }
}
