// Only the most recent successful photograph on each route is kept locally.
// Pictures stay separate from portable saves so they never crowd out career data.
import { routes } from './voyage.js'
const key = (i) => 'marea.album.' + i
export function snapshot(canvas, r, offset) {
  const print = document.createElement('canvas')
  const side = Math.min(canvas.width, canvas.height, 960)
  print.width = print.height = side
  const g = print.getContext('2d')
  const w = Math.min(canvas.width, canvas.height)
  const left = Math.max(0, (canvas.width - w) / 2 - offset * canvas.width)
  g.drawImage(canvas, left, (canvas.height - w) / 2, w, w, 0, 0, side, side)
  g.scale(side / 720, side / 720)
  const grad = g.createLinearGradient(0, 490, 0, 720)
  grad.addColorStop(0, '#031e3400')
  grad.addColorStop(1, '#031e34ee')
  g.fillStyle = grad
  g.fillRect(0, 490, 720, 230)
  g.strokeStyle = '#fff4d3ac'
  g.lineWidth = 2
  g.strokeRect(16, 16, 688, 688)
  g.fillStyle = '#ffda93'
  g.font = 'bold 16px system-ui'
  g.fillText('M A R E A    /    B O D R U M', 44, 598)
  g.fillStyle = '#fff9ea'
  g.font = 'italic 46px Georgia,serif'
  g.fillText(r.name ?? routes[r.index].name, 42, 658)
  g.textAlign = 'right'
  g.font = 'bold 17px system-ui'
  g.fillText('GÜN  ' + r.day, 676, 656)
  return print.toDataURL('image/jpeg', 0.89)
}
export function storePostcard(r, url) {
  try {
    localStorage.setItem(key(r.index), url)
  } catch {}
}
export function card(i, url, name) {
  if (!url || !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(url)) return ''
  return (
    '<a class="seaCard" download="Marea-' +
    (typeof i === 'number' ? i + 1 : i) +
    '.jpg" href="' +
    url +
    '"><img alt="' +
    (name ?? routes[i].name) +
    ' kartpostalı" src="' +
    url +
    '"><span>Kartpostalı indir</span></a>'
  )
}
export function album() {
  try {
    return routes.map((route, i) => card(i, localStorage.getItem(key(i)))).join('')
  } catch {
    return ''
  }
}
