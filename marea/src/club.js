import { icon as I } from './icons.js'
import * as E from './engine.js'
import * as R from './reef.js'
import { cast } from './night.js'
import { lots } from './coast.js'
import { snapshot, card } from './postcard.js'
import { reefView } from './reef-view.js'
const b = (k, t, c = '', off = false) =>
  '<button class="' + c + '" data-reef="' + k + '" ' + (off ? 'disabled' : '') + '>' + t + '</button>'
const cap = (t) => '<small class="rfCap">' + t + '</small>'
const gold = (n) => '★'.repeat(n) + '☆'.repeat(3 - n)
const row = (label, val) => '<div class="rfRow"><span>' + label + '</span><b>' + val + '</b></div>'
const tl = E.money
const photoKey = (i) => 'marea.resif.' + i
function read(i) {
  try {
    const url = localStorage.getItem(photoKey(i))
    return /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(url) ? url : ''
  } catch {
    return ''
  }
}
export function club(s, opts) {
  const root = document.createElement('section'),
    app = document.getElementById('app')
  root.id = 'reef'
  root.innerHTML = '<canvas></canvas><div id="rfHud"></div>'
  app.inert = true
  document.body.append(root)
  const canvas = root.querySelector('canvas'),
    hud = root.lastElementChild,
    $ = (k) => root.querySelector('#' + k)
  let zone = opts.zone ?? (s.day - 1) % 3,
    id = zone * 3,
    tab = '',
    p = R.pilot(),
    sim,
    time = 0,
    shot = '',
    score = 0,
    selection = 0,
    from = '',
    last = '',
    turn,
    stick,
    keys = {},
    axis = { x: 0, z: 0, y: 0 },
    error = false,
    record = false,
    warning = ''
  const ctrl = new AbortController(),
    listen = (el, kind, fn) => el.addEventListener(kind, fn, { signal: ctrl.signal })
  try {
    sim = reefView(canvas)
    sim.select(zone)
  } catch {
    error = true
  }
  const list = () => [zone * 3, zone * 3 + 1, zone * 3 + 2, ...(R.ready(s) ? [9] : [])]
  const left = () => list().find((i) => !R.taken(s)[i])
  const next = () => left() ?? list()[(list().indexOf(id) + 1) % list().length]
  function exit() {
    ctrl.abort()
    root.remove()
    sim?.close()
    app.inert = false
    opts.leave()
  }
  const bar = (a = 'exit', title = 'Resif Kulübü') =>
    '<div class="rfBar">' +
    b(a, I(a === 'exit' ? 'X' : 'ArrowLeft', 19), 'rfIcon') +
    '<div>' +
    cap('MAREA  /  ' + E.calendar(s.day)) +
    '<b>' +
    title +
    '</b></div>' +
    b('album', I('BookOpen', 17) + ' ' + R.seen(s) + '/9', 'rfIcon') +
    '</div>'
  function draw(page) {
    tab = page
    root.dataset.mode = page
    root.dataset.focus = 0
    axis = { x: 0, z: 0, y: 0 }
    stick = turn = null
    keys = {}
    last = ''
    const r = R.data(s),
      z = R.zones[zone],
      paid = R.signed(s),
      deal = R.signed(s, s.day - 1),
      pts = R.points(s, zone)
    const safe = error
      ? '<p>Su altı kamerası için WebGL 2 gerekiyor. Albümün ve anlaşmaların burada.</p>'
      : ''
    let html = ''
    if (page === 'home') {
      html =
        bar() +
        '<div class="rfBase"><div class="rfTabs">' +
        R.zones.map((v, i) => b('zone:' + i, v.title, i === zone ? 'current' : '')).join('') +
        '</div>' +
        '<div class="rfLetter"><div class="nFace nF' +
        z.face +
        '"></div><div>' +
        cap(cast[z.face].name + ' · ' + pts + '/9 ★') +
        '<p>“' +
        z.quote +
        '”</p></div></div>' +
        safe +
        (R.ready(s) && !r.best[9] ? '<p class="rfRare">Açık denizden bir çağrı var. Balinayı bul.</p>' : '') +
        b('dive', I('Waves', 19) + ' Dalışa başla', 'rfPrimary', error) +
        b(
          'offer',
          paid ? 'Bugünkü anlaşma' : pts ? 'Teklifleri karşılaştır · ' + pts + ' ★' : 'Kulüp nasıl kazanır?',
          'rfMinor',
        ) +
        '</div>'
    }
    if (tab === 'dive') {
      html =
        bar('home', z.title) +
        '<div class="rfSubjects">' +
        list()
          .map((v, j) =>
            b(
              'find:' + v,
              '<span>' +
                (v === 9 ? '✦ Balina' : R.species[v]) +
                '</span><small>' +
                gold(R.taken(s)[v]) +
                '</small>',
              v === id ? 'current' : '',
            ),
          )
          .join('') +
        '</div><div class="rfSquare"><div id="rfAim"></div></div><div id="rfMeter"></div>' +
        '<div class="rfOps"><div id="rfStick"><i></i></div>' +
        b('snap', I('Camera', 29), 'rfSnap', true) +
        '<div class="rfRight">' +
        b('auto', I('Navigation', 17) + ' Takip', 'rfTrack') +
        b('offer', I('Handshake', 16) + ' Teklif') +
        '</div></div>'
    }
    const panel = (title, body, back = 'home') =>
      '<div class="rfSheet"><article><div class="rfRow">' +
      cap(z.title) +
      b(back, I('X', 18), 'rfIcon') +
      '</div><h2>' +
      title +
      '</h2>' +
      body +
      '</article></div>'
    if (page === 'result') {
      html = panel(
        R.species[id],
        '<div class="rfRating">' +
          gold(score) +
          '</div>' +
          (shot ? card('resif-' + id, shot, R.species[id]) : '') +
          '<p>' +
          (warning ||
            (id === 9
              ? 'Balina sergisi açıldı. Artık her gün 5.500 ₺ sergi gelirin var.'
              : record
                ? 'Yeni albüm rekoru.'
                : 'En iyi puanın korunuyor.')) +
          '</p>' +
          b(
            'find:' + next(),
            left() !== undefined ? 'Sıradaki · ' + R.species[next()] : 'Yeniden keşfet',
            'rfPrimary',
          ) +
          b('offer', paid ? 'Anlaşmayı gör' : 'Teklif al · ' + pts + ' ★', 'rfMinor') +
          b('resume', 'Aynı kareyi yeniden çek', 'rfMinor') +
          b('home', 'Bölgelere dön', 'rfMinor'),
        'resume',
      )
    }
    if (page === 'offer') {
      const simple = R.offer(s, zone, 0),
        plan = R.offer(s, zone, 1),
        upfront = -R.initial(plan),
        unit = R.unit(plan),
        expect = E.quote(s, s.day + 1).count
      let body =
        row('Kulüp neti', tl(r.net)) +
        row('Grup kasası', tl(s.cash)) +
        (deal?.plan === 1 ? row('Bugün · Sergi tahmini', tl(E.quote(s).count * R.unit(deal))) : '') +
        (r.best[9] ? row('Balina sergisi', '+5.500 ₺ / gün') : '')
      if (paid)
        body +=
          '<h3>' +
          R.zones[paid.zone].title +
          ' · ' +
          paid.points +
          ' ★</h3><p>' +
          (paid.plan
            ? 'Sergi için ' +
              tl(-R.initial(paid)) +
              ' ödedin. Yarın her dolu ana otel odası ' +
              tl(R.unit(paid)) +
              ' getirir.'
            : 'Fotoğraflarını ' + tl(R.initial(paid)) + ' karşılığında sattın.') +
          ' Yeni sözleşme yarın. Bugün albümü tamamlamaya devam edebilirsin.</p>'
      else if (pts) {
        body +=
          '<h3>' +
          pts +
          ' yıldız · ' +
          lots[zone].name +
          '</h3><p>Her gün bir bölgeyle anlaşabilirsin. ' +
          [
            'Burada bir kıyı oteli açarsan tekliflerin değeri artar.',
            'Kıyı oteli avantajı etkin.',
            'Kıyı oteli ve iskele avantajı etkin.',
          ][simple.perk] +
          '</p>' +
          row('Satış · Hemen kasaya', tl(R.initial(simple))) +
          b('sign:0', 'Fotoğrafları sat', 'rfPrimary') +
          '<h3>Yarın sergi aç</h3>' +
          row('Hazırlık · Bugün', tl(-upfront)) +
          row('Yarın her dolu oda', tl(unit)) +
          row('Tahmin · ' + expect + ' oda', tl(expect * unit - upfront) + ' net') +
          '<p>Ana otelde en az ' +
          (Math.floor((upfront + R.initial(simple)) / unit) + 1) +
          ' oda satılırsa sergi daha kârlı. Doluluk değişebilir.</p>' +
          b(
            'sign:1',
            s.cash < upfront ? 'Kasa yetersiz' : 'Sergiyi planla · ' + tl(upfront),
            'rfMinor',
            s.cash < upfront,
          )
      } else
        body +=
          '<p>Önce bir canlı seç. Takip düğmesi kamerayı yaklaştırır. Kadraj altın olduğunda deklanşöre dokun. Her türün gün içindeki en iyi karesi sayılır.</p><p>Bir bölgede en fazla 9 yıldız topla. Günde bir kez fotoğrafları peşin sat veya yarınki ana otel doluluğuna bağlı bir sergi düzenle.</p>'
      html = panel(
        'Resif sözleşmesi',
        body + b('home', 'Bölgelere dön', 'rfMinor'),
        from === 'dive' ? 'resume' : 'home',
      )
    }
    if (page === 'album') {
      html = panel(
        'Deniz albümüm',
        '<p>' +
          R.seen(s) +
          ' / 9 canlı · ' +
          r.jobs +
          ' anlaşma · ' +
          tl(r.net) +
          ' net</p><div class="rfAlbum">' +
          r.best
            .map((value, i) => {
              const src = value && read(i)
              return b(
                'print:' + i,
                (src ? '<img src="' + src + '">' : I('Camera', 22)) +
                  '<span>' +
                  (i === 9 && !R.ready(s) ? 'Gizli canlı' : R.species[i]) +
                  '</span><small>' +
                  gold(value) +
                  '</small>',
                value ? 'found' : '',
                !value,
              )
            })
            .join('') +
          '</div><p>Dokuz türü çekince açık deniz rotası açılır. Fotoğraflar bu cihazda saklanır. Kayıt yedeği başarı puanlarını içerir.</p>',
        from === 'dive' ? 'resume' : 'home',
      )
    }
    if (page === 'print')
      html = panel(
        R.species[selection],
        card('resif-' + selection, read(selection), R.species[selection]) ||
          '<p>Bu fotoğraf bu cihazda yok. Tekrar çekebilirsin.</p>',
        'album',
      )
    hud.innerHTML = html
  }
  function shoot() {
    const l = R.lens(p, id, time)
    if (!l.stars || error) return
    score = l.stars
    record = score > R.data(s).best[id]
    if (!R.capture(s, id, score)) return
    opts.save()
    opts.chime(score === 3)
    shot = ''
    warning = ''
    try {
      sim.capture()
      shot = snapshot(canvas, { name: R.species[id], day: s.day }, 0)
      if (score >= R.data(s).best[id] || !read(id)) {
        const c = document.createElement('canvas')
        c.width = c.height = 414
        const g = c.getContext('2d'),
          w = Math.min(canvas.width, canvas.height)
        g.drawImage(canvas, (canvas.width - w) / 2, (canvas.height - w) / 2, w, w, 0, 0, 414, 414)
        localStorage.setItem(photoKey(id), c.toDataURL('image/jpeg', 0.78))
      }
    } catch {
      warning = 'Puan kaydedildi. Cihaz bu kareyi saklayamadı.'
    }
    draw('result')
  }
  function act(k) {
    const [a, v] = k.split(':'),
      i = Number(v)
    if (a === 'exit') return exit()
    if (a === 'home') return draw('home')
    if (a === 'zone') {
      zone = i
      id = i * 3
      p = R.pilot()
      sim?.select(zone)
      return draw('home')
    }
    if (a === 'dive') {
      p = R.pilot()
      id = left() ?? 3 * zone
      p.auto = true
      return draw('dive')
    }
    if (a === 'resume') return draw('dive')
    if (a === 'find') {
      id = i
      p.auto = true
      return draw('dive')
    }
    if (a === 'auto') {
      p.auto = !p.auto
      last = ''
      return
    }
    if (a === 'snap') return shoot()
    if (a === 'print') {
      selection = i
      return draw('print')
    }
    if (a === 'offer' || a === 'album') {
      if (tab !== 'print') from = tab
      return draw(a)
    }
    if (a === 'sign' && R.sign(s, zone, i, E)) {
      opts.chime(true)
      opts.save()
      draw('offer')
    }
  }
  listen(hud, 'click', (e) => {
    e.stopPropagation()
    const el = e.target.closest('[data-reef]')
    if (el && !el.disabled) act(el.dataset.reef)
  })
  function joystick(e) {
    const el = $('rfStick'),
      q = el.getBoundingClientRect(),
      x = e.clientX - q.x - q.width / 2,
      y = e.clientY - q.y - q.height / 2,
      l = Math.max(33, Math.hypot(x, y))
    axis.x = x / l
    axis.z = -y / l
    el.firstChild.style.transform = 'translate(' + axis.x * 31 + 'px,' + -axis.z * 31 + 'px)'
  }
  listen(root, 'pointerdown', (e) => {
    if (tab !== 'dive' || e.target.closest('button')) return
    if (e.target.closest('#rfStick')) {
      stick = e.pointerId
      joystick(e)
    } else turn = { id: e.pointerId, x: e.clientX, y: e.clientY }
    root.setPointerCapture(e.pointerId)
  })
  listen(root, 'pointermove', (e) => {
    if (tab !== 'dive') return
    if (e.pointerId === stick) joystick(e)
    if (turn?.id === e.pointerId) {
      p.auto = false
      p.yaw = R.wrap(p.yaw - (e.clientX - turn.x) * 0.005)
      p.pitch = R.clamp(p.pitch + (e.clientY - turn.y) * 0.0045, -1.1, 1.1)
      turn.x = e.clientX
      turn.y = e.clientY
    }
  })
  const release = (e) => {
    if (turn?.id === e.pointerId) turn = null
    if (stick === e.pointerId) {
      axis.x = axis.z = 0
      stick = null
      if ($('rfStick')) $('rfStick').firstChild.style.transform = ''
    }
  }
  for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) listen(root, k, release)
  listen(window, 'keydown', (e) => {
    if (e.repeat) return
    if (e.key === 'Escape') return tab === 'home' ? exit() : draw('home')
    if (tab !== 'dive') return
    if (e.code === 'Space') {
      e.preventDefault()
      shoot()
      return
    }
    keys[e.code] = true
  })
  listen(window, 'keyup', (e) => delete keys[e.code])
  listen(window, 'blur', () => {
    keys = {}
    axis.x = axis.z = 0
  })
  draw('home')
  return (dt) => {
    if (!sim || error || !['dive', 'home'].includes(tab)) return
    time += dt * (opts.reduce ? 0.45 : 1)
    try {
      if (tab === 'dive') {
        const pressed = (a, b) => Number(!!keys[a] || !!keys[b])
        R.step(p, id, time, dt, {
          x: axis.x + pressed('KeyD', 'ArrowRight') - pressed('KeyA', 'ArrowLeft'),
          z: axis.z + pressed('KeyW', 'ArrowUp') - pressed('KeyS', 'ArrowDown'),
          y: 0,
        })
        const l = R.lens(p, id, time),
          target = l.stars
            ? gold(l.stars) + ' · ' + R.species[id]
            : p.auto
              ? 'Yaklaşıyor…'
              : l.ratio < 1.55
                ? 'Biraz uzaklaş'
                : l.ratio > 7
                  ? 'Takip ile yaklaş'
                  : 'Canlıyı ortala'
        const text = target + ' · ' + E.number(l.d, 1) + ' m'
        if (text + p.auto !== last) {
          $('rfMeter').textContent = text
          root.dataset.focus = l.stars
          $('rfAim').style.transform = 'translate(-50%,-50%) rotate(' + Math.atan2(-l.el, l.az) + 'rad)'
          hud.querySelector('.rfSnap').disabled = !l.stars
          hud.querySelector('.rfTrack').classList.toggle('current', p.auto)
          last = text + p.auto
        }
      }
      sim.render(p, time, R.ready(s), tab === 'home')
    } catch (e) {
      console.error(e)
      error = true
      draw('home')
    }
  }
}
