import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
const vertexShader = `
 varying vec3 wp;
 varying vec4 projected;
 uniform mat4 textureMatrix;
 void main(){
   projected=textureMatrix*vec4(position,1.);
   wp=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`
const fragmentShader = `
 varying vec3 wp;
 varying vec4 projected;
 uniform sampler2D tDiffuse;
 uniform float time,dark,pond;
 float ripple(vec2 p){
  return sin(p.x*5.1+sin(p.y*4.2+time)+time*.85)*.5+
         sin(p.y*8.2-p.x*2.3+time*1.7)*.29+sin(p.x*11.8+p.y*13.8-time*1.6)*.13+
         sin(23.2*p.y+18.1*p.x+sin(p.x*4.-time*2.3))*.08;
 }
 void main(){
  vec3 v=normalize(cameraPosition-wp);
  float dist=length(wp-cameraPosition);
  vec2 st=wp.xz*(pond>.5?1.:.43);
  vec2 w=vec2(ripple(st),ripple(st.yx+3.51));
  vec3 normal=normalize(vec3(w.x*.085,1.,w.y*.15));
  float fres=pow(1.-max(0.,dot(normal,v)),3.);
  vec3 col;
  if(pond>.5){
   vec2 pos=projected.xy/projected.w+w*vec2(.004,.014);
   vec3 reflected=texture2D(tDiffuse,pos).rgb;
   float caustic=pow(1.-abs(sin(4.*(w.x+w.y*.2+sin(st.y*8.+time*.55)))),6.);
   vec3 bottom=mix(vec3(.015,.49,.52),vec3(.008,.3,.39),dark);
   bottom+=vec3(.18,.26,.24)*caustic*max(0.,1.-dist*.05);
   col=mix(bottom,reflected,.14+.71*fres);
  }else{
   col=mix(vec3(.002,.23,.28),vec3(.01,.10,.19),smoothstep(0.,70.,dist));
   col+=vec3(.048,.109,.197)*fres;
   col+=vec3(.014,.060,.10)*w.x*w.y;
   col=mix(col,vec3(.054,.188,.342),smoothstep(20.,110.,dist));
   col*=1.-dark*.935;
  }
  vec3 light=normalize(vec3(-.74,.46,.48));
  float spec=pow(max(0.,dot(reflect(-v,normal),light)),92.);
  col+=vec3(1.,.91,.65)*spec*2.4*(1.-dark);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`
export function scenery(scene, atlas) {
  const sky = new T.Mesh(
    new T.SphereGeometry(410, 40, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: { atlas: { value: atlas }, dark: { value: 0 }, rain: { value: 0 } },
      vertexShader,
      fragmentShader: `
 varying vec3 wp;
 uniform float dark,rain;
 uniform sampler2D atlas;
 void main(){
  vec3 dir=normalize(wp-cameraPosition);
  float a=max(0.,dir.y);
  vec3 day=mix(vec3(.95,.79,.6),vec3(.32,.62,.91),smoothstep(.0,.32,a));
  day=mix(day,vec3(.045,.26,.62),smoothstep(.2,.86,a));
  float glow=max(0.,dot(dir,normalize(vec3(-.74,.46,.48))));
  day+=vec3(1.,.72,.39)*(.35*pow(glow,10.)+pow(glow,350.)+2.*smoothstep(.9996,.9999,glow));
  float lon=atan(dir.z,dir.x)*.63661977;
  float hx=abs(fract(lon*.5+.28)*2.-1.);
  vec3 panorama=texture2D(atlas,vec2(.004+hx*.992,.675+clamp(a*1.00,0.,.32))).rgb;
  day=mix(panorama,day,smoothstep(.142,.316,a));
  day=mix(day,vec3(.29,.37,.43),rain*.65);
  vec3 night=mix(vec3(.107,.09,.16),vec3(.006,.017,.054),smoothstep(.0,.3,a));
  night+=panorama*vec3(.05,.068,.091)*(1.-smoothstep(.14,.3,a));
  vec3 horizon=mix(day,night,dark);
  vec3 farSea=vec3(.054,.188,.342)*(1.-dark*.935);
  gl_FragColor=vec4(mix(farSea,horizon,smoothstep(-.014,.012,dir.y)),1.);
  #include <colorspace_fragment>
 }`,
    }),
  )
  scene.add(sky)
  const uniforms = {
    textureMatrix: { value: new T.Matrix4() },
    tDiffuse: { value: null },
    time: { value: 0 },
    dark: { value: 0 },
    pond: { value: 0 },
    color: { value: null },
  }
  const sea = new T.Mesh(
    new T.PlaneGeometry(700, 700),
    new T.ShaderMaterial({ uniforms, vertexShader, fragmentShader }),
  )
  sea.rotation.x = -Math.PI / 2
  sea.position.y = -1.42
  scene.add(sea)
  const pool = new Reflector(new T.PlaneGeometry(26, 10), {
    textureWidth: 640,
    textureHeight: 384,
    multisample: 0,
    clipBias: 0.002,
    shader: { uniforms, vertexShader, fragmentShader },
  })
  pool.material.uniforms.pond.value = 1
  pool.rotation.x = -Math.PI / 2
  pool.position.set(0, -0.065, 11)
  scene.add(pool)
  const mirror = pool.onBeforeRender
  let update = true
  pool.onBeforeRender = function (...args) {
    if (update) {
      mirror.apply(pool, args)
      update = false
    }
  }
  return (time, dark, rain, redraw) => {
    update = redraw || update
    for (const m of [sea, pool]) {
      m.material.uniforms.time.value = time
      m.material.uniforms.dark.value = dark
    }
    sky.material.uniforms.dark.value = dark
    sky.material.uniforms.rain.value = rain ? 1 : 0
  }
}
