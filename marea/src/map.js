import { facade } from './collection.js'
// Photographic management map. The walkable scene in world.js is a separate 3D space.
const $ = (q) => document.querySelector(q)
export function setupMap() {
  const scene = $('#scene'),
    canvas = $('#photo'),
    pins = $('#pins'),
    ctx = canvas.getContext('2d')
  const bg = document.createElement('div'),
    night = document.createElement('div')
  bg.id = 'coast'
  bg.append(night)
  scene.prepend(bg)
  let zoom = 1,
    x = 0,
    y = 0,
    w = 1,
    h = 1,
    W = 1,
    H = 1,
    active = true,
    orig = 0
  let property = -1
  const hotel = document.createElement('div')
  hotel.id = 'estate'
  hotel.hidden = true
  bg.append(hotel)
  function select(id) {
    if (property === id) return
    property = id
    zoom = 1
    orig = 0
    y = 0
    hotel.hidden = id < 0
    night.hidden = id >= 0
    bg.classList.toggle('selectedHotel', id >= 0)
    hotel.innerHTML = id >= 0 ? facade(id) : ''
    layout()
  }
  let portrait = false
  let touches = new Map(),
    moved = 0,
    dirty = true,
    prev = -1
  function layout() {
    W = innerWidth
    H = innerHeight
    portrait = W / H < 1.11
    const ratio = property >= 0 ? 4 / 3 : portrait ? 911 / 1727 : 1672 / 941
    bg.classList.toggle('tall', portrait)
    w = Math.max(W, H * ratio) * zoom
    h = w / ratio
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W
      canvas.height = H
    }
    x = Math.max(W - w, Math.min(0, (W - w) / 2 + orig * w))
    y = Math.max(H - h, Math.min(0, (H - h) / 2 + y))
    bg.style.cssText = `width:${w}px;height:${h}px;transform:translate3d(${x}px,${y}px,0)`
    y -= (H - h) / 2
    dirty = true
    position()
  }
  function position() {
    for (const b of pins.children) {
      const xx = +b.dataset.x,
        yy = +b.dataset.y
      let px = x + w * xx,
        py = (H - h) / 2 + y + h * yy
      if (portrait) {
        const i = +b.dataset.i
        px = x + w * [0.288, 0.618, 0.767, 0.418][i]
        py = (H - h) / 2 + y + h * [0.554, 0.492, 0.578, 0.624][i]
      } else if (zoom < 1.1 && H < 540) py = Math.max(py, H * 0.45)
      if (zoom === 1) {
        const gap = portrait && W <= 710 ? 56 : W <= 840 ? 110 : 150
        px = Math.min(Math.max(57, px), W - gap)
        if (portrait && H < 670 && +b.dataset.i === 3) {
          py = Math.min(py, H - 230)
          px = W < 420 ? W * 0.37 : W * 0.49
        }
      }
      b.style.left = px + 'px'
      b.style.top = py + 'px'
      b.style.visibility = py < 110 || py > H - 58 || px < 10 || px > W - 10 ? 'hidden' : ''
    }
  }
  function scale(t, mx = W / 2, my = H / 2) {
    const ratio = Math.max(1, Math.min(2.8, zoom * t)) / zoom
    zoom *= ratio
    orig += ((mx - W / 2) * (1 - ratio)) / (w * ratio)
    y = y * ratio + (my - H / 2) * (1 - ratio)
    if (zoom === 1) {
      orig = 0
      y = 0
    }
    layout()
  }
  function drag(e) {
    if (!active || !touches.has(e.pointerId)) return
    const old = touches.get(e.pointerId),
      dx = e.clientX - old[0],
      dy = e.clientY - old[1]
    const second = [...touches.entries()].find(([i]) => i !== e.pointerId)?.[1]
    if (second) {
      const dist = (x, y) => Math.hypot(x - second[0], y - second[1])
      scale(dist(e.clientX, e.clientY) / Math.max(1, dist(...old)), e.clientX, e.clientY)
    } else if (zoom > 1) {
      orig = (x - (W - w) / 2 + dx) / w
      y += dy
      layout()
    }
    touches.set(e.pointerId, [e.clientX, e.clientY])
    moved += Math.abs(dx) + Math.abs(dy)
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    touches.set(e.pointerId, [e.clientX, e.clientY])
    moved = 0
  }
  canvas.onpointermove = drag
  canvas.onpointerup = canvas.onpointercancel = (e) => touches.delete(e.pointerId)
  canvas.onwheel = (e) => {
    e.preventDefault()
    scale(Math.exp(-0.0014 * e.deltaY), e.clientX, e.clientY)
  }
  canvas.ondblclick = (e) => scale(zoom > 1 ? 0.3 : 1.55, e.clientX, e.clientY)
  function paint(t, minute, rain, reduce) {
    if (W !== innerWidth || H !== innerHeight) layout()
    if (!active || (!dirty && t - prev < (reduce ? 450 : 42))) return
    dirty = false
    prev = t
    const dusk = Math.max(0, Math.min(1, (minute - 1060) / 170))
    night.style.opacity = dusk
    if (property >= 0) hotel.style.setProperty('--twilight', dusk)
    bg.style.filter = rain ? 'saturate(.65) brightness(.8)' : ''
    ctx.clearRect(0, 0, W, H)
    if (reduce) return
    const seconds = t * 0.001
    if (rain) {
      ctx.lineWidth = 1.2
      ctx.strokeStyle = 'rgba(228,240,252,.38)'
      ctx.beginPath()
      for (let j = 0; j < 270; j++) {
        const u = ((j * 53.67 + seconds * 122) % (W + 30)) - 20,
          v = (j * j * 2.67 + seconds * 640) % H
        ctx.moveTo(u, v)
        ctx.lineTo(u + 2, v + 11)
      }
      ctx.stroke()
    } else if (property < 0) {
      // Small wave highlights over the sea and swimming pool.
      const top = (H - h) / 2 + y
      for (let i = 1; i < 480; i++) {
        const v = (i * 7.54321) % 1,
          u = (i * i * 1.312167) % 1
        const a = Math.sin(seconds * (1 + v * 2) + i * 73.2)
        if (a < 0.64) continue
        const xx = i < 135 ? 0.402 + v * 0.216 : 0.26 + v * 0.74
        const yy = portrait
          ? i < 135
            ? 0.605 + (u - 0.5) * 0.015 - 0.065 * (xx - 0.5)
            : 0.73 + u * 0.24
          : i < 135
            ? 0.591 + (u - 0.5) * 0.045 - 0.23 * (xx - 0.5)
            : 0.835 + u * 0.16 + (xx < 0.5 ? 0.29 * (0.5 - xx) : 0)
        const px = x + w * xx,
          py = top + h * yy
        ctx.fillStyle = dusk > 0.5 ? `rgba(255,207,123,${a - 0.64})` : `rgba(255,255,239,${a - 0.64})`
        ctx.fillRect(px + Math.sin(seconds + i) * 4, py, a * 3.7, 1.2)
      }
      if (dusk < 0.75) {
        for (let i = 0; i < 4; i++) {
          const X = x + w * ((0.09 + seconds * 0.012 + i * 0.018) % 1.35),
            Y = top + h * ((portrait ? 0.32 : 0.12) + Math.sin(seconds * 0.32 + i) * 0.011 + i * 0.006)
          const size = w * (0.0035 + i * 0.00043),
            wing = Math.sin(seconds * 4 + i) * size * 0.42
          ctx.strokeStyle = `rgba(30,48,62,${0.72 - dusk})`
          ctx.lineWidth = 1.4
          ctx.beginPath()
          ctx.moveTo(X - size, Y - wing)
          ctx.quadraticCurveTo(X - 0.5 * size, Y - 0.4 * size, X, Y)
          ctx.quadraticCurveTo(X + 0.5 * size, Y - 0.4 * size, X + size, Y - wing)
          ctx.stroke()
        }
      }
    }
  }
  window.addEventListener('resize', layout)
  layout()
  return {
    property: select,
    paint,
    position,
    scale,
    reset: () => scale(0.1),
    setActive(on) {
      active = on
      canvas.hidden = bg.hidden = !on
      $('#world').hidden = on
      if (on) layout()
    },
  }
}
