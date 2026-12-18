import {height} from './storeys.js'
export function wings(p) {
  const floors = []
  const lobby = p.cells.indexOf(1)
  if (lobby !== -1)
    floors.push({
      slot: lobby,
      name: 'Ana lobi',
      level: 0,
      places: ['Satış müdürü', 'Resepsiyon', 'Genel müdür'],
      office: true,
    })
  p.cells.forEach((v, i) => {
    if (v !== 2 && v !== 3) return
    for (let k = 0; k < height(p,i); k++)
      floors.push({
        slot: i,
        name: (v === 2 ? 'Otel ' : 'Villa ') + String(i + 1).padStart(2, '0'),
        level: k,
        ...(k>=2?{units:[{type:1},{type:1},{type:k===height(p,i)-1?2:1}]}:{}),
        places: Array.from({ length: v === 2 ? 3 : 2 }, (_, j) => String((i + 1) * 100 + k * 10 + j + 1)),
      })
  })
  return floors
}
export const levelName = (f) => f.name + ' · ' + (f.admin ? 'B1' : f.level ? f.level+'. kat' : 'Zemin')
export const center = (f, j) => (j - (f.places.length - 1) / 2) * 8
export const stopAt = (f, j) =>
  j === -1
    ? { x: -4 * f.places.length + 1.3, yaw: -Math.PI / 2, z: 1.94, pitch: -0.066 }
    : { x: center(f, j), z: f.office ? -0.62 : -1.39, yaw: f.office ? 0 : 0.17, pitch: -0.115 }
export function location(f, p) {
  if (p.z >= 0) return -1
  return Math.max(0, Math.min(f.places.length - 1, Math.floor((p.x + f.places.length * 4) / 8)))
}
