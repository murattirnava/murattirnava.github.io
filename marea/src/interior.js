import { furnish } from './venues.js'
import { profile } from './mobile.js'
import * as T from 'three'
import { batch } from './bay.js'
import { navigatorFor } from './navigation.js'
import { company, serviceCast } from './staff.js'

import { center } from './floors.js'
export { wings, levelName, stopAt, location } from './floors.js'
export function interior(f, p, atlas, open, rooms = [], visitors = []) {
  const doors=[],windows=[]
  let water
  const levelTag=f.admin?'B1':f.level?String(f.level).padStart(2,'0'):'G'
  const group = new T.Group(),
    { part, flush } = batch(group),
    obstacles = [],
    materials = {},
    n = f.places.length,
    W = 4 * n
  const { PI, sin, cos } = Math,
    oak = [0x693624, 0x452b21, 0x815332][p.style],
    fabric = [0x164262, 0xb9533c, 0x52755a][p.fabric],
    cloth = [0xf6ebd4, 0xd8b68c, 0x497184][p.decor],
    sand = 0xefe0ca,
    brass = 0xd7a361,
    dark = 0x1c2732
  const box = (x, y, z, w, h, d, c = oak) => part('block', c, x, y, z, w, h, d)
  const stop = (x, z, w, d) =>
    obstacles.push([x - w / 2 - 0.24, x + w / 2 + 0.24, z - d / 2 - 0.24, z + d / 2 + 0.24])
  function block(x, y, z, w, h, d, c) {
    box(x, y, z, w, h, d, c)
    stop(x, z, w, d)
  }
  const glow = (x, y, z, w, h, d) => part('light', 0xffdc92, x, y, z, w, h, d)
  function finish(id, g, x, y, z, a = 0, b = 0) {
    const o = new T.Mesh(g, materials[id])
    o.position.set(x, y, z)
    o.rotation.set(a, b, 0)
    group.add(o)
  }
  function tile(id, x, y, z, w, h, ry = 0, rx = 0) {
    const [u, v] = [
        [1, 1],
        [0, 2],
        [1, 2],
        [2, 1],
        [0, 1],
      ][id],
      geo = new T.PlaneGeometry(w, h),
      uv = geo.attributes.uv
    for (let k = 0; k < uv.count; k++)
      uv.setXY(k, (u + 0.01 + 0.98 * uv.getX(k)) / 3, (2 - v + 0.01 + 0.98 * uv.getY(k)) / 3)
    materials[id] ??= new T.MeshBasicMaterial({
      map: atlas,
      color: [0xcab397, 0xe5d8ce, 0xffffff, 0xffffff, 0xefe2da][id],
    })
    finish(id, geo, x, y, z, rx, ry)
  }
  function label(str, x, y, z, w, h, rot = 0, bg = '#0e323a') {
    const key = 'sign' + str
    if (!materials[key]) {
      const c = document.createElement('canvas')
      c.width = 768
      c.height = Math.round((768 * h) / w)
      const g = c.getContext('2d')
      g.fillStyle = bg
      g.fillRect(0, 0, c.width, c.height)
      g.lineWidth = 4
      g.strokeStyle = '#bd9461'
      g.strokeRect(7, 7, c.width - 14, c.height - 14)
      g.font = '600 ' + c.height * 0.46 + 'px Georgia, serif'
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      g.fillStyle = '#ffe9ba'
      g.fillText(str, c.width / 2, c.height * 0.54, c.width * 0.92)
      const tex = new T.CanvasTexture(c)
      tex.colorSpace = T.SRGBColorSpace
      tex.anisotropy = 4
      materials[key] = new T.MeshBasicMaterial({ map: tex })
    }
    finish(key, new T.PlaneGeometry(w, h), x, y, z, 0, rot)
  }
  function pot(x, z) {
    stop(x, z, 0.52, 0.52)
    part('pole', 0xb46c45, x, 0.406, z, 0.64, 0.57, 0.64)
    part('pole', brass, x, 0.695, z, 0.663, 0.064, 0.663)
    for (let i = 0; i < 14; i++) {
      const a = 2.4 * i
      part(
        'oval',
        i % 2 ? 0x346444 : 0x5d8652,
        x + 0.26 * cos(a),
        1.27 + 0.26 * cos(2 * a),
        z + 0.26 * sin(a),
        0.217,
        1.34,
        0.116,
        0.52 * sin(a),
        0,
        -0.55 * cos(a),
      )
    }
  }
  function pendant(x, z, y = 2.69) {
    part('pole', brass, x, (y + 3.68) / 2, z, 0.026, 3.68 - y, 0.026)
    part('oval', brass, x, y + 0.095, z, 0.53, 0.257, 0.53)
    glow(x, y - 0.016, z, 0.344, 0.134, 0.344)
  }
  function chair(x, z, front, c = cloth) {
    block(x, 0.52, z, 0.84, 0.237, 0.88, c)
    box(x, 0.91, z + front * 0.388, 0.84, 0.72, 0.166, c)
    for (const a of [-1, 1])
      for (const b of [-1, 1]) box(x + a * 0.34, 0.31, z + b * 0.34, 0.062, 0.39, 0.065, brass)
  }
  block(0, 1.97, 4.125, 2 * W, 3.78, 0.23, sand)
  for (const a of [-W, W]) block(a, 1.98, -1.67, 0.18, 3.78, 11.5, sand)
  box(0, 0.067, -1.7, W * 2, 0.13, 11.5, sand)
  box(0, 3.834, -1.7, W * 2, 0.22, 11.5, sand)
  block(0, 1.93, -7.34, W * 2, 3.73, 0.19, sand)
  // A continuous gallery with a runner, brass borders, numbered doors and open thresholds.
  box(0, 0.15, 1.98, 2 * W, 0.03, 1.94, fabric)
  for (const z of [1.11, 2.85]) {
    box(0, 0.169, z, 2 * W, 0.01, 0.037, brass)
    box(0, 3.62, z, 2 * W, 0.16, 0.16, oak)
    glow(0, 3.56, z + 0.105, 2 * W, 0.026, 0.049)
  }
  for (let j = 0; j < n; j++) {
    const x = center(f, j),
      type=f.units?.[j].type,
      lobby = f.office && !f.admin && j === 1,
      door = lobby ? 2.31 : 1.04
    tile(0, x, 0.145, -3.57, 7.97, 7.28, 0, -PI / 2)
    tile(1, x, 0.154, -3.36, 5.3, 4.84, 0, -PI / 2)
    if (j) block(x - 4, 1.96, -3.58, 0.176, 3.64, 7.16, sand)
    box(x, 3.35, 0, door * 2, 0.78, 0.22, oak)
    for (const side of [-1, 1]) {
      const dx = x + side * (door + 4) * 0.5
      block(dx, 1.96, 0, 4 - door, 3.65, 0.21, sand)
      box(x + side * door, 1.57, 0.04, 0.15, 2.93, 0.34, oak)
      box(x + side * (door + 0.103), 1.57, 0.133, 0.022, 2.9, 0.018, brass)
      box(dx, 0.34, 0.12, 4 - door, 0.418, 0.078, oak)
      for (let i = -2; i <= 2; i++) box(dx + i * 0.122, 1.96, 0.129, 0.043, 3.63, 0.061, oak)
      glow(dx, 2.08, 0.18, 0.107, 0.84, 0.095)
      glow(x + side * 2.91, 3.699, -3.68, 0.078, 0.032, 6.85)
      box(x + side * 3.08, 3.589, -3.64, 0.21, 0.25, 7, oak)
      pendant(x + side * 1.167, -3.57)
    }
    if(!lobby){
      const leaf=new T.Group()
      leaf.position.set(x,0,-.022)
      group.add(leaf)
      const {part:panel,flush:join}=batch(leaf)
      panel('block',oak,0,1.557,0,2.012,2.85,.082)
      for(const sign of [-1,1]){
        panel('block',brass,sign*.814,1.53,0,.019,2.55,.1)
        panel('block',brass,0,1.53+sign*1.274,0,1.66,.019,.1)
      }
      panel('block',dark,.724,1.3,0,.164,.39,.125)
      panel('block',brass,.593,1.23,0,.37,.047,.189)
      panel('light',0x6cf9cf,.72,1.42,0,.063,.024,.134)
      join()
      doors.push({x,leaf})
    }
    const text = f.places[j].toLocaleUpperCase('tr')
    label(text, x, 3.306, 0.123, lobby ? 3.38 : 1.99, 0.523)
    label(text, x + door + 0.59, 1.77, 0.134, 0.974, 0.269)
    label('M A R E A    /    ' + (levelTag), x, 2.19, 3.95, 2.85, 0.54, PI)
    box(x, 1.88, 3.99, 4.5, 3.4, 0.086, oak)
    for (const a of [-1, 1]) {
      pot(x + 3.25 * a, 3.33)
      glow(x + 1.97 * a, 1.98, 3.91, 0.047, 2.94, 0.045)
    }
    pendant(x, 1.94, 3.01)
    const light = new T.PointLight(0xffdb9c, 10, 8, 2)
    light.position.set(x, 2.93, -2.58)
    if(profile.shadow || lobby)group.add(light)
    if (lobby) {
      for (let k = -20; k <= 20; k++) box(x + k * 0.157, 1.92, -7.105, 0.109, 3.65, 0.2, oak)
      if(f.project){
        const shade=[0,0x985835,0x146f72,0x183756][f.project]
        box(x,2.33,-6.94,5.84,1.53,.08,shade)
        for(const y of [1.62,3.04])glow(x,y,-6.88,5.75,.023,.03)
        label(f.name.toLocaleUpperCase('tr'),x,2.34,-6.87,4.95,.78)
        for(const sign of [-1,1]){
          for(let k=0;k<f.project+1;k++) {
            const dx=sign*(2.65+.21*k)
            box(x+dx,1.92,-6.77,.11,3.56,.14,brass)
            glow(x+dx,1.94,-6.69,.034,3.27,.02)
          }
        }
      }else label('M A R E A', x, 2.47, -6.97, 4.51, 0.98)
      for(let i=0;i<22;i++){
        const theta=i*2*PI/22, radius=1.24
        const y=3.04+.19*sin(theta*3)
        part('pole',brass,x+cos(theta)*radius,(3.72+y)/2,-4.45+sin(theta)*radius,.014,3.72-y,.014)
        part('light',0xffedbf,x+cos(theta)*radius,y,-4.45+sin(theta)*radius,.061,.32,.061)
      }
      for(const side of [-1,1]){
        for(let k=0;k<5;k++)box(x+side*3.879,1.91,-3.51+k*.111,.043,3.48,.058,brass)
        for(const z of [-1.2,-5.74]){
          box(x+side*3.84,2,z,.093,1.69,.198,oak)
          glow(x+side*3.75,2,z,.09,1.19,.081)
        }
        pot(x+side*3.1,-3.91)
      }
      block(x, 0.785, -4.57, 4.48, 1.28, 1.11, oak)
      tile(4, x, 0.819, -4.005, 4.39, 1.058)
      box(x, 1.442, -4.57, 4.74, 0.116, 1.29, dark)
      glow(x, 0.288, -3.991, 4.43, 0.062, 0.018)
      part('oval', brass, x - 0.82, 1.59, -4.36, 0.269, 0.187, 0.269)
      for (const a of [-1, 1]) {
        pot(x + a * 2.96, -5.68)
        chair(x + a * 3.16, -2.19, -1)
        box(x + a * 2.34, 2.5, -6.964, 0.056, 1.39, 0.06, brass)
      }
    } else {
      // One panorama shared across the floor. Move the crop with the eye for parallax.
      const view=new T.PlaneGeometry(3.75,3.31)
      const uv=view.attributes.uv
      for(let i=0;i<4;i++)uv.setXY(i,.13+.17*uv.getX(i),.671+.168*uv.getY(i))
      materials.window??=new T.MeshBasicMaterial({map:atlas})
      finish('window',view,x+1.6,1.97,-7.196)
      windows.push({x:x+1.6,uv})
      for(const a of [-1,1]){
        box(x+1.6+a*1.78,1.95,-7.17,.07,3.38,.085,oak)
        box(x+1.6,1.95+a*1.64,-7.17,3.63,.065,.085,brass)
      }
      // Flowering bougainvillea and the balcony railing outside the window.
      for(let i=0;i<17;i++){
        const dx=x+.27+i*.16, y=.53+.095*sin(2.7*i)
        part('oval',i%2?0x245743:0x5b8039,dx,y,-7.08,.42,.31,.19)
        if(profile.shadow)part('oval',i%3?0xac255d:0xec638b,dx,y+.15,-7.02,.18,.16,.12)
      }
      box(x+1.6,.75,-7.04,3.46,.052,.042,brass)
      for (const a of [-1, 1])
        for (let k = 0; k < 4; k++)
          part('pole', cloth, x + 1.63 + a * (1.62 + 0.084 * k), 1.96, -6.99, 0.131, 3.49, 0.18)
      if (f.office && j === 0) {
        box(x - 2.02, 2.014, -7.116, 3.032, 1.84, 0.146, dark)
        label(f.admin?'M A L İ    T A B L O':'S A T I Ş    /    M A R E A', x - 2.02, 2.622, -7.032, 2.772, 0.419)
        for (let k = 0; k < 7; k++) {
          const h = [0.48, 0.7, 0.52, 0.86, 0.93, 0.74, 1.05][k]
          box(x - 3.196 + k * 0.389, 1.242 + h / 2, -7.031, 0.222, h, 0.039, k < 5 ? 0x50acaa : brass)
        }
      } else if (f.office) {
        for (let k = -6; k <= 6; k++) box(x - 2.05 + k * 0.234, 1.919, -7.005, 0.195, 3.53, 0.166, oak)
        label('M A R E A', x - 2.05, 2.409, -6.885, 2.78, 0.797)
        for (let k = -1; k <= 1; k++) {
          part('pole', brass, x - 2.05 + k * 0.49, 1.49, -6.766, 0.178, 0.42, 0.182)
          part('oval', brass, x - 2.05 + k * 0.49, 1.722, -6.766, 0.418, 0.359, 0.329)
        }
        box(x - 2.05, 1.239, -6.823, 2.55, 0.116, 0.517, dark)
      } else {
        box(x - 2.1, 2.08, -7.18, 2.7, 1.97, 0.087, oak)
        box(x-2.1,2.08,-7.122,2.54,1.82,.038,fabric)
        for(let k=-3;k<=3;k++){
          const a=k*.32
          part('oval',k%2?brass:cloth,x-2.1+a,2.09+.15*sin(k),-7.091,.21,.96+.4*sin(k*1.43),.034,0,0,-.24)
        }
      }
      if(f.zones?.[j]) {
        if(f.zones[j]==='pool'&&f.pool){
          // A single animated surface, without a second camera or a reflection pass.
          water=materials.ripple=new T.ShaderMaterial({
            uniforms:{clock:{value:0}},transparent:true,opacity:.86,depthWrite:false,
            vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
            fragmentShader:`varying vec2 v;uniform float clock;
            void main(){
              vec2 p=v*vec2(32.,19.);
              float wave=sin(p.y*3.+sin(p.x+clock)+clock)+sin(p.x*1.3+cos(p.y*2.-clock));
              float light=smoothstep(1.28,2.,wave)*(.24+v.x*.48);
              gl_FragColor=vec4(mix(vec3(.005,.43,.51),vec3(.72,1.,.95),light),.77);
              #include <colorspace_fragment>
            }`})
          finish('ripple',new T.PlaneGeometry(5.11,3).rotateX(-Math.PI/2),x,.565,-5.08)
        }
        furnish(f.zones[j],x,{upgrade:f.upgrades?.[j],pool:f.pool,box,block,part,chair,pot,glow,oak,cloth,brass,fabric,dark,label})
      }else if(f.admin && j===1) {
        block(x,.84,-4.46,4.66,.16,1.91,oak)
        for(const side of [-1,1]){
          box(x+side*1.58,.48,-4.46,.34,.68,1.41,brass)
          for(let n=-1;n<=1;n++){
            chair(x+n*1.43,-4.46+side*1.48,side,fabric)
            box(x+n*1.43,.928,-4.46+side*.636,.58,.019,.38,cloth)
            part('pole',0xa7cbd2,x+n*1.43+.42,1.013,-4.46+side*.46,.126,.18,.126)
          }
        }
        for(let i=-4;i<=4;i++)part('oval',i%2?0xffffff:0xc25b82,x+i*.12,1.07,-4.46,.238,.224,.23)
        pot(x+3,-5.35)
        pot(x-3,-5.35)
      } else if (f.office) {
        block(x, 0.636, -4.38, 3.48, 0.93, 1.19, j === 0 ? fabric : oak)
        box(x, 1.143, -4.38, 3.69, 0.119, 1.39, dark)
        label(text, x, 0.72, -3.77, 1.89, 0.396)
        chair(x, -5.69, -1, fabric)
        for (const a of [-1, 1]) chair(x + 1.161 * a, -2.73, 1)
        block(x - 3.34, 1.36, -4.51, 0.72, 2.48, 4.06, oak)
        for (let k = 0; k < 4; k++) {
          box(x - 2.938, 0.38 + k * 0.582, -4.51, 0.155, 0.06, 3.91, brass)
          for (let m = 0; m < 14; m++)
            box(
              x - 2.974,
              0.61 + k * 0.582,
              -6.21 + m * 0.233,
              0.135,
              0.362 + sin(m) * 0.067,
              0.177,
              [fabric, cloth, brass][(m + k) % 3],
            )
        }
        pot(x + 3, -4.45)
      } else {
        block(x - 2.29, 0.479, -4.29, 2.87, 0.685, 2.31, oak)
        box(x - 2.29, 0.937, -4.29, 2.91, 0.318, 2.377, 0xffefd8)
        box(x - 1.41, 1.101, -4.29, 0.729, 0.09, 2.404, fabric)
        box(x - 3.768, 1.176, -4.29, 0.153, 2.086, 3.101, fabric)
        for (const a of [-1, 1]) {
          part('oval', 0xfff6df, x - 3.17, 1.202, -4.29 + a * 0.551, 0.861, 0.314, 1.03)
          pendant(x - 3.277, -4.29 + a * 1.62, 2.01)
        }
        for(let k=-4;k<=4;k++)box(x-3.671,1.615,-4.29+k*.312,.042,1.026,.016,brass)
        for(const side of [-1,1]){
          part('oval',cloth,x-2.87,1.309,-4.29+side*.49,.49,.574,.844,0,0,-.41)
          box(x-1.41+side*.264,1.15,-4.29,.027,.009,2.397,brass)
        }
        box(x+1.58,1.91,-7.165,.049,3.21,.048,dark)
        box(x+1.58,.913,-7.16,3.51,.055,.039,dark)
        if(type===2){
          block(x+1.49,.45,-5.84,2.56,.52,.94,cloth)
          box(x+1.49,.926,-6.22,2.56,.69,.22,cloth)
          for(const a of [-1,1]){
            box(x+1.49+a*1.19,.77,-5.84,.24,.48,.94,cloth)
            part('oval',a===1?0xa76238:0x1a6970,x+1.49+a*.68,.986,-5.94,.616,.672,.33)
          }
          block(x+1.47,.48,-4.22,1.77,.11,.75,oak)
          for(const a of [-1,1])box(x+1.47+a*.62,.314,-4.22,.1,.34,.54,brass)
          part('pole',brass,x+1.8,.65,-4.22,.2,.25,.2)
          for(let i=-3;i<=3;i++)part('oval',0xcc4a82,x+1.8+i*.041,.81+.055*sin(i),-4.22,.137,.159,.148)
        }else {
          chair(x + 2.18, -5.14, -1)
          if(type===0)pot(x+1,-6.04)
          if(type===1){
            part('pole',brass,x+1.19,.5,-5.43,.068,.76,.068)
            part('pole',oak,x+1.19,.893,-5.43,.829,.06,.829)
            part('pole',cloth,x+1.19,1.01,-5.43,.198,.186,.198)
          }
        }
        pot(x + 3.18, -5.866)
        block(x + 3.45, 0.768, -3.22, 0.771, 1.22, 2.22, oak)
        box(x + 3.846, 2.151, -3.46, 0.09, 1.201, 2.134, dark)
        const kit = rooms.find((r) => r.no === f.places[j])?.kit
        if (kit === 0) {
          for (let a = -11; a <= 11; a++)
            part('pole', a % 2 ? 0x16374b : 0x234960, x + 1.59 + a * 0.165, 1.94, -6.83, 0.237, 3.52, 0.22)
          box(x + 1.59, 3.56, -6.71, 3.91, 0.054, 0.086, brass)
        }
        if (kit === 1) {
          const cx = x - 1.29
          block(cx, 0.66, -2.39, 1.1, 0.097, 0.67, oak)
          for (const dx of [-0.425, 0.425])
            for (const dz of [-0.23, 0.23]) box(cx + dx, 0.409, -2.39 + dz, 0.053, 0.547, 0.053, brass)
          for (const u of [-1, 1]) {
            part('pole', cloth, cx + u * 0.33, 0.72, -2.29, 0.31, 0.023, 0.31)
            part('pole', 0xfff3d8, cx + u * 0.33, 0.811, -2.29, 0.179, 0.172, 0.179)
            part('pole', 0x4a2922, cx + u * 0.33, 0.903, -2.29, 0.15, 0.012, 0.15)
          }
          part('pole', brass, cx, 0.909, -2.54, 0.24, 0.401, 0.24)
          part('cone', dark, cx, 1.16, -2.54, 0.27, 0.13, 0.27)
        }
        if (kit === 2)
          for (let k = 0; k < 3; k++)
            part(
              'oval',
              [cloth, fabric, 0xfff8df][k],
              x - 1.73,
              1.18 + 0.17 * k,
              -3.64,
              1.07,
              0.267,
              0.86,
              0,
              0.21 * k,
            )
      }
    }
    if (f.office && !(f.admin && j===1)) {
      const z = lobby ? -4.8 : -4.59,
        y = lobby ? 1.751 : 1.509
      box(x + 0.876, y, z, 1.06, 0.59, 0.087, dark)
      box(x + 0.876, y - 0.326, z, 0.073, 0.287, 0.12, brass)
      box(x + 0.876, y, z + 0.061, 0.84, 0.023, 0.02, brass)
    }
  }
  for (const a of [-1, 1]) {
    for (const d of [-1, 1]) box(a * (W - 0.14), 1.57, 1.97 + d * 0.57, 0.098, 2.87, 1.111, brass)
    label(levelTag, a * (W - 0.22), 3.281, 1.96, 0.842, 0.389, (-a * PI) / 2)
  }
  flush()
  const guests=company(group,f,open,visitors)
  let lastTime=0
  function animate(t,cam,actors,mode=0) {
    if(water)water.uniforms.clock.value=t*.86
    if(materials.window){
      materials.window.color.setHex([0xffffff,0xffad77,0x4869a9][mode])
      for(const pane of windows){
        const dx=cam.position.x-pane.x
        if(Math.abs(dx)>6)continue
        const u=.126-.083*Math.tanh(dx/3)
        if(Math.abs(pane.uv.getX(0)-u)>.0003){
          for(let i=0;i<4;i++)pane.uv.setX(i,u+(i%2)*.17)
          pane.uv.needsUpdate=true
        }
      }
    }
    const dt=Math.max(0,t-lastTime)
    lastTime=t
    if(f.venue)actors=serviceCast(f,t,cam.position.x,profile.people)
    for(const {x,leaf} of doors){
      const distance=Math.hypot(cam.position.x-x,cam.position.z)
      const near=distance<2.95 || actors?.some(a=>Math.hypot(a.x-x,a.z)<2.7)
      const dest=near?x-2.08:x
      const blend=dt===0||distance<1?1:1-Math.exp(-dt*11)
      leaf.position.x+=(dest-leaf.position.x)*blend
    }
    guests(t,cam,actors)
  }
  const clear = (x, z) =>
    Math.abs(x) < W - 0.43 &&
    z < 3.711 &&
    z > -6.71 &&
    !obstacles.some(([a, b, c, d]) => x >= a && x <= b && z >= c && z <= d)
  const visible = (a, b) => {
    const n = Math.ceil(Math.hypot(a.x - b.x, a.z - b.z) / 0.066)
    for (let i = 1; i <= n; i++)
      if (!clear(a.x + ((b.x - a.x) * i) / n, a.z + ((b.z - a.z) * i) / n)) return false
    return true
  }
  let nav
  return {
    group,
    animate,
    clear,
    path: (a, b) => (nav ??= navigatorFor(clear, visible))(a, b),
    dispose() {
      group.traverse((m) => {
        if (m.isInstancedMesh) m.dispose()
        m.geometry?.dispose()
        if (m.material?.map && m.material.map !== atlas) m.material.map.dispose()
        m.material?.dispose()
      })
    },
  }
}
