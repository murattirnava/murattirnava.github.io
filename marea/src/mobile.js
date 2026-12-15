export const profiles = [
  { name:'Düşük', pixels:460000, dpr:1, fps:30, shadow:0, people:5 },
  { name:'Orta', pixels:920000, dpr:1.45, fps:30, shadow:1024, people:10 },
  { name:'Yüksek', pixels:1550000, dpr:1.85, fps:60, shadow:1536, people:15 },
  { name:'Ultra', pixels:2500000, dpr:2.3, fps:60, shadow:2048, people:22 },
]
export function autoProfile({hardwareConcurrency: cores=4, deviceMemory: ram=4}={}) {
  return cores<=2 || ram<=2 ? 0 : cores>=10 && ram>=8 ? 3 : cores>=6 && ram>=4 ? 2 : 1
}
export function pref(k, fallback) {
  try { return localStorage.getItem('mareamobile.'+k) ?? fallback } catch { return fallback }
}
export function remember(k,v) {
  try { localStorage.setItem('mareamobile.'+k,String(v)); return true } catch { return false }
}
const saved=Number(pref('quality',-1))
export let mode=Number.isInteger(saved)&&profiles[saved]?saved:-1
export let profile = profiles[mode] || profiles[autoProfile(globalThis.navigator)]
export function select(level) {
  mode=level
  profile=profiles[level] || profiles[autoProfile(globalThis.navigator)]
  remember('quality',level)
}
export function resolution(w,h,dpr,p,scale=1) {
  return Math.min(dpr,p.dpr,Math.sqrt(p.pixels/(w*h))) * scale
}
// Hysteresis and a cooldown avoid reallocating render buffers during a single hitch.
export function adapt(scale, ms, fps) {
  if(ms>1250/fps) return Math.max(.64,scale-.12)
  if(ms<1080/fps) return Math.min(1,scale+.06)
  return scale
}
const samples=new WeakMap()
export function fit(gl,w,h) {
  gl.setPixelRatio(resolution(w,h,devicePixelRatio,profile))
  gl.setSize(w,h,false)
  samples.set(gl,{w,h,scale:1,last:0,time:0,count:0})
}
export function measure(gl) {
  const o=samples.get(gl)
  if(!o) return
  const now=performance.now(), ms=now-o.last
  o.last=now
  if(ms>1800 || ms<=0){o.time=o.count=0;return}
  o.count++
  o.time+=ms
  if(o.time<2000 || o.count<6) return
  const next=adapt(o.scale,o.time/o.count,profile.fps)
  o.count=o.time=0
  if(next===o.scale) return
  o.scale=next
  gl.setPixelRatio(resolution(o.w,o.h,devicePixelRatio,profile,next))
}
