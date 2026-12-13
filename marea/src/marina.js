import { snapshot, storePostcard, card, album } from './postcard.js'
import * as V from './voyage.js'
import { bay } from './bay.js'
import * as E from './engine.js'
import { icon as I } from './icons.js'
const seconds = (ms) => (ms ? (ms / 1000).toFixed(1).replace('.', ',') + ' sn' : '—')
export function marina(s, ui) {
  const { action, box, p, section, line, tiles, tile } = ui,
    l = V.chart(s),
    q = E.quote(s)
  const photos = album()
  const intro =
    l.day === s.day
      ? 'Bugünün seferi tamam. Serbest turlar kasayı ve puanı etkilemez.'
      : !q.count
        ? 'Otelde misafir yok. Bugün serbest tur yapabilirsin.'
        : 'Altın şamandıraları takip edip otele dön. Her oyun gününde ilk tamamlanan sefer gelir ve puan kazandırır.'
  return (
    '<div class="marinaHero"><div>' +
    I('Sailboat', 24) +
    '<small>MAREA &nbsp; / &nbsp; BODRUM</small></div><h2>Mavi Rota</h2></div>' +
    p(intro) +
    line('Aktif yat', V.createRun(s, 0, q).yacht.name) +
    action('city:1', 'Yat pazarına git', 'Anchor', 'secondary') +
    V.routes
      .map((route, i) => {
        const run = V.createRun(s, i, q)
        return box(
          '<small class="gold">' +
            route.hour +
            ' &nbsp; / &nbsp; ' +
            (l.stamps[i] ? l.stamps[i] + ' TUR · ' + seconds(l.best[i]) : 'İLK SEFER') +
            '</small><h2>' +
            route.name +
            '</h2>' +
            p(route.desc) +
            (run
              ? (run.practice
                  ? ''
                  : line(run.guests + ' misafir · Tur bedeli', E.money(run.guests * run.pay))) +
                action(
                  'launch:' + i,
                  run.practice ? 'Serbest tur' : 'Denize açıl',
                  'Sailboat',
                  i === 0 ? 'primary' : 'secondary',
                )
              : p('Gece rotasını açmak için diğer iki rotada birer ücretli sefer tamamla.')),
          'marinaCard',
        )
      })
      .join('') +
    section('Kaptan günlüğü') +
    tiles(tile('Sefer', l.trips), tile('Fotoğraf', l.photos), tile('Toplam gelir', E.money(l.net))) +
    p(
      'Hasarsız dönersen 4.500 ₺ alırsın. Aynı turda süre hedefine yetişirsen 5.500 ₺, mesafenin en az %75’ini kendin yönetirsen 9.000 ₺ daha kazanırsın.',
    ) +
    (photos
      ? section('Koy albümü') +
        photos +
        p('Bu cihazda her rotanın son kartpostalı saklanır. Kartpostallar kayıt dosyasına eklenmez.')
      : '') +
    section('Tersane', E.money(s.cash)) +
    V.upgrades
      .map(([title, icon, price, desc], i) =>
        box(
          line(I(icon) + title, l.mods[i] ? 'Takıldı' : E.money(price)) +
            p(desc) +
            (l.mods[i] ? '' : action('refit:' + i, 'Tekneye ekle', 'Plus', 'secondary', price > s.cash)),
        ),
      )
      .join('') +
    p(
      'Tüm ödemeler oyun parasındadır. Saatler rotanın ışığını belirler. Turda otelin saati durur. Tamamlamadan ayrılırsan ücret veya ceza işlemez.',
    )
  )
}
const button = (cmd, label, title = '', cls = '') =>
  '<button type="button" data-sail="' +
  cmd +
  '" class="' +
  cls +
  '" ' +
  (title ? 'aria-label="' + title + '"' : '') +
  '>' +
  label +
  '</button>'
const icon = (cmd, name, label) => button(cmd, I(name), label, 'helmIcon')
function hud(r) {
  return (
    '<div id="helmTop">' +
    icon('pause', 'Pause', 'Duraklat') +
    '<div class="course"><i id="bearing">' +
    I('Navigation', 21) +
    '</i><span><small id="leg"></small><b id="waypoint"></b></span></div>' +
    icon('view', 'Camera', 'Kamera değiştir') +
    '</div>' +
    '<div id="instrument"><span id="knots"></span><span id="clockSea"></span><span id="bumps"></span></div>' +
    '<div id="sonar"><svg viewBox="-240 -240 480 480">' +
    V.isles
      .map(([x, z, b]) => '<circle cx="' + x + '" cy="' + z + '" r="' + b + '" fill="#8eac88"/>')
      .join('') +
    '<path id="trail" fill="none" stroke="#e8f7ff" stroke-width="5" stroke-dasharray="9 11"/><circle id="beacon" r="21" fill="#ffcf75" stroke="#463c23" stroke-width="5"/><path id="pointerBoat" fill="#fff" stroke="#133f45" stroke-width="4" d="M0 -37 L24 22 L0 12 L-24 22 Z"/></svg></div>' +
    '<div id="navText" role="status"></div><div id="throttle"><div>' +
    button('left', I('ChevronRight', 26), 'Sola dön') +
    button('right', I('ChevronRight', 26), 'Sağa dön') +
    '</div><div>' +
    button('brake', I('ChevronsRight', 22), 'Yavaşla') +
    button('fast', I('FastForward', 23) + '<i id="power"></i>', 'Hızlan') +
    '</div></div>' +
    button('assist', '', 'Dümen yardımı', 'pilot') +
    '<div id="seaSheet"></div>'
  )
}
// A low two-tone engine layer follows actual boat speed and fades at stops.
export function engineSound(ctx) {
  if (!ctx) return () => {}
  const gain = ctx.createGain()
  gain.gain.value = 0
  const bass = ctx.createOscillator(),
    overtone = ctx.createOscillator()
  bass.type = 'triangle'
  bass.connect(gain)
  overtone.connect(gain)
  gain.connect(ctx.destination)
  bass.start()
  overtone.start()
  return (speed) => {
    const t = ctx.currentTime
    if (speed < 0) {
      bass.stop()
      overtone.stop()
      gain.disconnect()
      return
    }
    gain.gain.setTargetAtTime(speed ? 0.013 + speed * 0.00067 : 0, t, 0.12)
    bass.frequency.setTargetAtTime(42 + speed * 2.5, t, 0.14)
    overtone.frequency.setTargetAtTime(85 + speed * 5.1, t, 0.14)
  }
}
export function sail(s, r, opts) {
  const root = document.createElement('section')
  root.id = 'voyage'
  root.innerHTML =
    '<canvas aria-label="Üç boyutlu Marea koyları"></canvas><div id="controlsSea">' + hud(r) + '</div>'
  const $ = (id) => root.querySelector('#' + id),
    sheet = $('seaSheet')
  document.body.appendChild(root)
  const app = document.getElementById('app')
  app.inert = true
  let v
  try {
    v = bay(root.querySelector('canvas'), r)
  } catch (err) {
    console.error(err)
    app.inert = false
    root.remove()
    throw err
  }
  const sound = engineSound(opts.ac)
  let postcard = '',
    view = 0,
    paused = false,
    closed = false,
    current = '',
    time = 0,
    lastPaint = -1,
    noticeUntil = 0
  const held = new Map(),
    controller = new AbortController()
  const on = (el, key, fn) => el.addEventListener(key, fn, { signal: controller.signal })
  const txt = (id, str) => {
    if ($(id).textContent !== str) $(id).textContent = str
  }
  const notify = (str) => {
    txt('navText', str)
    noticeUntil = time + 2
  }
  function close() {
    sound(-1)
    closed = true
    controller.abort()
    held.clear()
    v.dispose()
    root.remove()
    app.inert = false
    opts.leave()
  }
  function pause() {
    if (r.phase === 'done') return
    sound(0)
    held.clear()
    paused = true
    render()
  }
  function command(key) {
    if (closed) return
    if (key === 'leave') {
      close()
      return
    }
    if (key === 'pause') {
      pause()
      return
    }
    if (key === 'resume') paused = false
    if (key === 'start' && r.phase === 'ready') {
      r.phase = 'sail'
      notify('Altın halkadan geç')
    }
    if (key === 'view' && !paused && r.phase === 'sail') {
      view = (view + 1) % 3
      notify(['Takip', 'Dümen', 'Havadan'][view])
    }
    if (key === 'assist') {
      r.assist = !r.assist
      hudFrame()
      notify(r.assist ? 'Dümen yardımı açık' : 'Dümen sende')
    }
    if (key === 'swim' || key === 'photo') {
      V.decide(r, key)
      notify(
        key === 'photo'
          ? 'Yeni durak · Yunus resifi'
          : r.practice
            ? 'Yüzme molası'
            : 'Yüzme molası · +0,10 puan',
      )
      opts.chime()
    }
    if (key === 'snap' && r.phase === 'photo') {
      if (Math.abs(V.focus(r)) < 0.36) {
        try {
          const offset = v.paint(time, view, opts.reduce)
          postcard = snapshot(root.querySelector('canvas'), r, offset)
        } catch {}
      }
      V.shutter(r)
      notify(r.photo ? 'Fotoğrafı yakaladın!' : 'Yunuslar daldı')
      if (r.photo) opts.chime(true)
    }
    render()
  }
  const keys = {
    ArrowRight: 'right',
    KeyD: 'right',
    ArrowLeft: 'left',
    KeyA: 'left',
    ArrowUp: 'fast',
    KeyW: 'fast',
    ArrowDown: 'brake',
    KeyS: 'brake',
  }
  on(root, 'pointerdown', (e) => {
    const b = e.target.closest('button')
    if (!b || !['left', 'right', 'fast', 'brake'].includes(b.dataset.sail)) return
    e.preventDefault()
    b.setPointerCapture(e.pointerId)
    held.set(e.pointerId, b.dataset.sail)
  })
  for (const name of ['pointercancel', 'pointerup', 'lostpointercapture'])
    on(root, name, (e) => held.delete(e.pointerId))
  on(root, 'click', (e) => {
    e.stopPropagation()
    const b = e.target.closest('button')
    if (b) command(b.dataset.sail)
  })
  on(document, 'keydown', (e) => {
    if (e.repeat && !keys[e.code]) return
    if (keys[e.code]) {
      held.set(e.code, keys[e.code])
      e.preventDefault()
    } else if (e.code === 'Escape') command(paused ? 'resume' : 'pause')
    else if (e.code === 'Space') {
      e.preventDefault()
      command(paused ? 'resume' : r.phase === 'ready' ? 'start' : r.phase === 'photo' ? 'snap' : 'pause')
    } else if (e.code === 'KeyC') command('view')
  })
  on(document, 'keyup', (e) => held.delete(e.code))
  on(document, 'visibilitychange', () => {
    if (document.hidden) pause()
  })
  on(window, 'blur', pause)
  const call = (cmd, label, alt = false) =>
    button(cmd, label, '', 'action ' + (alt ? 'secondary' : 'primary'))
  function render() {
    const page = paused ? 'paused' : r.phase
    if (page === current) return
    current = page
    held.clear()
    root.dataset.phase = page
    const name = V.routes[r.index].name
    let text = ''
    const done = call('leave', opts.link === 'gala' ? 'Davete dön' : 'Marinaya dön', true)
    if (paused)
      text =
        '<small>SEFER DURAKLATILDI</small><h2>' +
        name +
        '</h2><p>Oklarla veya A ve D ile yön ver. Hızlanmak için sağdaki düğmeyi ya da W tuşunu basılı tut. Virajlarda yavaşla. Yardımı kapatıp mesafenin %75’ini kendin yönetirsen hasarsız turda 9.000 ₺ ek prim var.</p>' +
        call('resume', 'Devam et') +
        call('leave', 'Seferi iptal et', true)
    else if (page === 'ready')
      text =
        '<small>' +
        (r.practice ? 'SERBEST TUR' : r.guests + ' MİSAFİR') +
        ' &nbsp; / &nbsp; ' +
        r.path.length +
        ' DURAK</small><h2>' +
        name +
        '</h2><p>Sol oklarla yön ver, sağdan hızlan veya yavaşla. Dümeni bıraktığında yardımcı seni altın halkaya yöneltir. ' +
        (r.practice ? 'Bu tur serbest.' : 'Hasarsız ' + V.deadline(r) + ' sn içinde dön, 5.500 ₺ prim al.') +
        '</p>' +
        call('start', I('Anchor', 17) + ' Demir al') +
        done
    else if (page === 'choice')
      text =
        '<small>2. DURAK &nbsp; / &nbsp; KAPTANIN KARARI</small><h2>Koyda bir mola</h2><p>Misafirlerin yüzmek istiyor. Biraz açıkta ise yunuslar göründü. Hangisini seçiyorsun?</p>' +
        call('swim', r.practice ? 'Yüzme molası' : 'Yüzme molası · +0,10 puan') +
        call(
          'photo',
          r.practice ? 'Yunusları çek' : 'Yunusları çek · +' + E.money(14500 + 8000 * r.mods[2]),
          true,
        )
    else if (page === 'photo')
      text =
        '<small>YUNUS RESİFİ</small><p>İşaret altın bölgedeyken çek.</p><div class="timing"><b></b><i id="cursorSea"></i></div>' +
        call('snap', I('Camera', 18) + ' Fotoğrafı çek')
    else if (page === 'done') {
      const z = V.reward(r)
      const row = (l, n) => '<div class="line"><span>' + l + '</span><b>' + n + '</b></div>'
      text =
        '<small>' +
        (r.practice ? 'SERBEST TUR' : 'SEFER TAMAMLANDI') +
        ' &nbsp; / &nbsp; ' +
        seconds(r.t * 1000) +
        '</small><h2>' +
        name +
        '</h2>' +
        (r.practice
          ? '<p>Serbest tur tamamlandı. Kasa ve misafir puanı değişmedi.</p>'
          : row('Biletler', E.money(z.base)) +
            (z.tip ? row('Hasarsız tur', E.money(z.tip)) : '') +
            (z.sprint ? row('Süre primi', E.money(z.sprint)) : '') +
            (z.skipper ? row('Usta kaptan', E.money(z.skipper)) : '') +
            (z.souvenir ? row('Fotoğraf', E.money(z.souvenir)) : '') +
            (z.damage ? row('Onarım', E.money(-z.damage)) : '') +
            row('Kasaya giren', E.money(z.paid)) +
            row('Otel puanı', (z.rating > 0 ? '+' : '') + E.number(z.rating, 3)) +
            (r.index !== 2 && s.sea.stamps[r.index] === 1 && s.sea.stamps[1 - r.index]
              ? '<p>Yakamoz rotası açıldı.</p>'
              : '')) +
        (opts.link === 'gala' && s.gala?.booking?.sea ? '<p>Davet için tekne görevi tamamlandı.</p>' : '') +
        card(r.index, postcard) +
        call('leave', opts.link === 'gala' ? 'Davete dön' : 'Marinaya dön')
    }
    sheet.innerHTML = text ? '<article>' + text + '</article>' : ''
  }
  function hudFrame() {
    const stop = V.target(r)
    if (!stop) return
    txt('leg', r.next + 1 + ' / ' + r.path.length + '  ·  ' + Math.round(V.distance(r)) + ' m')
    txt('waypoint', stop[2])
    $('bearing').style.transform = 'rotate(' + (V.bearing(r) - Math.PI / 4) + 'rad)'
    txt('knots', Math.round(r.speed * 1.944) + ' kn')
    txt(
      'clockSea',
      Math.floor(r.t / 60) +
        ':' +
        String(Math.floor(r.t) % 60).padStart(2, '0') +
        (r.practice || r.hits || r.t > V.deadline(r) ? '' : ' / ' + V.deadline(r) + ' sn'),
    )
    txt('bumps', r.hits ? 'Hasar × ' + r.hits : 'Hasarsız')
    $('power').style.width = r.boost * 12.5 + '%'
    const pilot = root.querySelector('.pilot')
    pilot.textContent = r.assist ? 'Yardım açık' : 'Manuel'
    pilot.classList.toggle('active', r.assist)
    $('trail').setAttribute(
      'd',
      'M' +
        r.x +
        ' ' +
        r.z +
        r.path
          .slice(r.next)
          .map((p) => ' L' + p[0] + ' ' + p[1])
          .join(''),
    )
    $('beacon').setAttribute('cx', stop[0])
    $('beacon').setAttribute('cy', stop[1])
    $('pointerBoat').setAttribute(
      'transform',
      'translate(' + r.x + ' ' + r.z + ') rotate(' + (r.yaw * 180) / Math.PI + ')',
    )
    if (time >= noticeUntil) txt('navText', '')
    if ($('cursorSea')) $('cursorSea').style.left = 50 + V.focus(r) * 49 + '%'
  }
  render()
  return (dt) => {
    if (closed) return
    if (!paused) {
      time += dt
      const buttons = [...held.values()]
      const input = {
        steer: Number(buttons.includes('right')) - Number(buttons.includes('left')),
        brake: buttons.includes('brake'),
        fast: buttons.includes('fast'),
      }
      const next = r.next,
        hits = r.hits
      if (r.phase === 'photo') r.focus += dt
      V.tick(r, input, dt)
      sound(r.phase === 'sail' ? r.speed : 0)
      if (r.hits > hits) notify('Sığlık · Yavaşla ve dön')
      if (r.next !== next) {
        if (r.phase === 'done') {
          V.settle(s, r, E)
          opts.save()
          if (postcard) storePostcard(r, postcard)
          opts.chime(true)
        } else opts.chime()
      }
      render()
    }
    if (!paused || time !== lastPaint) {
      hudFrame()
      v.paint(time, view, opts.reduce)
      lastPaint = time
    }
  }
}
