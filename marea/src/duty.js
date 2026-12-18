import { coastView } from './cove-view.js'
import { schedule, review, play, requests, kits, praise, duration, clock } from './shift.js'
import { cast } from './night.js'
import { lots, preset, opened, playable, same, get } from './coast.js'
import * as E from './engine.js'
import { icon as I } from './icons.js'
import { direct, length } from './arrival.js'
const btn = (key, text, cl = '') =>
  '<button data-shift="' + key + '" class="' + cl + '">' + text + '</button>'
const face = (id) => '<span class="nFace nF' + id + '"></span>'
const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n)
const cash = E.money
export function duty(s, { lot, save, chime, leave, reduce }) {
  const i = lots[lot]
    ? lot
    : Math.max(
        0,
        lots.findIndex((_, j) => opened(s, j)),
      )
  const b = get(s, i),
    live = opened(s, i)
  const plan = live ? b.live : playable(b.draft) ? b.draft : preset()
  const day = schedule(plan, s.day, i)
  let moves = live && b.shift?.day === s.day ? b.shift.moves.slice() : []
  let r = review(day, moves),
    use = false,
    mode = r.step,
    t = 0,
    floor,
    previous = '',
    scene,
    closed = false,
    usingList = false
  const root = document.createElement('div')
  root.id = 'duty'
  root.innerHTML =
    '<section class="duStage"><canvas aria-label="Karşılama vardiyası"></canvas><div class="duHeader"></div><div class="duScene"></div></section><section class="duDesk"></section>'
  document.body.append(root)
  document.getElementById('app').inert = true
  const head = root.querySelector('.duHeader'),
    caption = root.querySelector('.duScene'),
    desk = root.lastChild
  try {
    scene = coastView(root.querySelector('canvas'), plan, i, reduce)
  } catch {
    root.classList.add('duFlat')
  }
  const here = lots[i].name
  function close(next) {
    if (closed) return
    closed = true
    scene?.dispose()
    root.remove()
    document.getElementById('app').inert = false
    leave(next)
  }
  function choice(k, v, h, cls = '') {
    return btn(
      k,
      '<span><b>' + v + '</b><small>' + h + '</small></span>' + I('ChevronRight', 16),
      'duChoice ' + cls,
    )
  }
  function intro(who, title, desc, avatar = '') {
    return (
      '<div class="duTitle">' +
      avatar +
      '<div><small>' +
      who +
      '</small><h2>' +
      title +
      '</h2></div></div><p>' +
      desc +
      '</p>'
    )
  }
  function lineup() {
    return day.list
      .map(
        (g, j) =>
          '<div class="duArrival">' +
          face(g.id) +
          '<span>' +
          cast[g.id].name +
          '<small>' +
          kits[g.kit] +
          '</small></span><b>' +
          (r.events[j] ? r.events[j].room.no + ' · ' + r.events[j].stars + '★' : clock(g.due)) +
          '</b></div>',
      )
      .join('')
  }
  function draw() {
    root.dataset.phase = mode
    const count = day.list.length,
      ev = r.events.at(-1)
    const chip = live ? 'GÜN ' + s.day : 'PROVA'
    head.innerHTML =
      btn('exit', I('X', 20) + '<span class="duSr">Çıkış</span>') +
      '<div><small>' +
      chip +
      ' · ' +
      here +
      '</small><strong>' +
      clock(r.time) +
      ' &nbsp; · &nbsp; ' +
      r.events.length +
      '/' +
      count +
      ' oda</strong></div>' +
      btn('list', I(usingList ? 'ArrowLeft' : 'Users', 17) + (usingList ? ' Geri' : ' Liste'))
    let html = ''
    if (usingList) {
      html =
        intro(
          'REZERVASYONLAR',
          'Geliş listesi',
          'Saatler, misafirlere söz verdiğin en geç giriş saatlerini gösterir.',
        ) +
        lineup() +
        '<p>' +
        day.rooms
          .map((room) => room.no + ' · ' + kits[room.kit] + ' · ' + duration(room, r, false) + ' dk')
          .join('<br>') +
        '</p>' +
        btn('list', 'Vardiyaya dön', 'duNext')
    } else if (mode === 'team') {
      html =
        intro(
          'GENEL MÜDÜR · EKİP PLANI',
          'İlk anahtar',
          count +
            ' odayı sırayla hazırla. Doğru oda ve zamanında teslim ikişer yıldız getirir. Her giriş 1 yıldızla başlar. Yıldız başına 1.500 ₺, tam puana +3.500 ₺.',
        ) +
        '<div class="duNote">' +
        (live
          ? 'Vardiya sonunda net prim kasana geçer. Bu tesiste günde bir kez oynayabilirsin.'
          : 'Ücretsiz prova · Kasan ve puanın değişmez. Prim için Kıyı Mimarı’nda tesis aç.') +
        '</div>' +
        choice('team:0', 'Mevcut ekiple başla', 'Standart hazırlık · Kesinti yok') +
        choice('team:1', 'İkinci görevliyi çağır', 'Oda başına en çok 10 dk kazan · Primden 3.500 ₺ düşer')
    } else if (mode === 'sale') {
      html =
        intro(
          'SATIŞ MÜDÜRÜ · ' + clock(r.time),
          day.extra,
          'Acente tüm grup için özel bir karşılama istedi. Ekibin 10 dakikasını alır. Kalan misafirler bekleyebilir mi?',
        ) +
        lineup() +
        choice('sale:1', 'Paketi sat · +4.200 ₺', 'Saati ' + clock(r.time + 10) + ' yapar') +
        choice('sale:0', 'Odalara öncelik ver', 'Süre ve prim aynı kalır')
    } else if (mode === 'room') {
      const g = day.list[r.events.length]
      html = intro(
        'EN GEÇ ' + clock(g.due) + ' · ' + kits[g.kit],
        cast[g.id].name,
        '“' + requests[g.kit] + '”',
        face(g.id),
      )
      if (r.rush)
        html += btn(
          'boost',
          I('Clock', 16) + (use ? 'Hızlı hazırlık açık · Geri al' : 'Hızlı hazırlık · 1 hak · −15 dk'),
          'duRush' + (use ? ' on' : ''),
        )
      html += '<div class="duHint">Bir oda seç · En kısa hazırlık 5 dk</div>'
      day.rooms.forEach((a, j) => {
        if (r.events.some((e) => e.room === a)) return
        const minutes = duration(a, r, use),
          ready = r.time + minutes
        html += btn(
          'room:' + j,
          '<strong>' +
            a.no +
            '</strong><span><b>' +
            kits[a.kit] +
            '</b><small>' +
            a.f.name +
            ' · ' +
            (a.f.level ? a.f.level+'. kat' : 'Zemin') +
            ' · ' +
            minutes +
            ' dk</small></span><em class="' +
            (ready > g.due ? 'late' : '') +
            '">' +
            clock(ready) +
            '</em>',
          'duRoom',
        )
      })
    } else if (mode === 'walk') {
      html =
        '<div class="duMoving">' +
        face(ev.g.id) +
        '<span><b>' +
        cast[ev.g.id].name +
        '</b><small>Oda ' +
        ev.room.no +
        ' · ' +
        clock(ev.time) +
        '</small></span>' +
        btn('skip', 'Atla ' + I('ChevronRight', 14)) +
        '</div><div class="duMeter"><i></i></div>'
    } else if (mode === 'review') {
      const msg = ev.match
        ? ev.early
          ? praise[ev.g.kit]
          : 'Oda güzel ama ' + (ev.time - ev.g.due) + ' dakika bekledim.'
        : 'İstediğim özellik bu odada yoktu.'
      html =
        intro(
          'ODA ' + ev.room.no + ' · ' + cast[ev.g.id].name,
          stars(ev.stars),
          '“' + msg + '”',
          face(ev.g.id),
        ) +
        '<div class="duNote">' +
        (ev.match ? 'İstek karşılandı' : 'İstek karşılanmadı') +
        ' · ' +
        (ev.early ? 'Zamanında' : ev.time - ev.g.due + ' dk gecikme') +
        '</div>' +
        btn(
          'next',
          { room: 'Sıradaki misafir', sale: 'Satış müdürü arıyor', done: 'Vardiya raporu' }[r.step] +
            I('ChevronRight', 17),
          'duNext',
        ) +
        btn('repeat', 'Teslimi tekrar izle', 'duAgain')
    } else {
      html =
        intro(
          'VARDİYA RAPORU · ' + r.stars + '/' + count * 5 + ' ★',
          r.perfect ? 'Kusursuz karşılama' : 'Günün son anahtarı',
          live
            ? 'Net prim kasana işlendi. Yarın yeni bir grup geliyor.'
            : 'Prova tamamlandı. Gelir ve puan örnek olarak gösteriliyor.',
        ) +
        lineup() +
        '<p>Yıldızlar ' +
        cash(r.stars * 1500) +
        (r.premium ? ' · Paket +' + cash(r.premium) : '') +
        (r.fee ? ' · Ekip −' + cash(r.fee) : '') +
        (r.perfect ? ' · Bonus +3.500 ₺' : '') +
        '</p><div class="duTotal">' +
        (live ? 'Net prim' : 'Örnek prim') +
        '<b>+' +
        cash(r.amount) +
        '</b></div>' +
        (r.rating ? '<p>Otel puanı +' + r.rating.toFixed(2).replace('.', ',') + ' · Üst sınır 10</p>' : '') +
        (live ? btn('dinner', 'Akşam servisine geç', 'duNext') : '') +
        (live && same(b.live, b.draft)
          ? btn('visit', 'Oda ' + r.events[0].room.no + ' · Kata çık', 'duNext')
          : '') +
        btn('exit', 'Vardiyadan çık', live && same(b.live, b.draft) ? 'duAgain' : 'duNext') +
        (!live ? btn('retry', 'Yeniden prova yap', 'duAgain') : '')
    }
    desk.innerHTML = html
    desk.scrollTop = 0
    previous = ''
  }
  function set(v) {
    mode = v
    t = 0
    usingList = false
    draw()
  }
  function take(k) {
    const next = review(day, [...moves, k])
    if (!next || (live && !play(s, i, k, E))) return
    moves.push(k)
    r = next
    if (live) save()
    chime(r.step === 'done')
    use = false
    set(mode === 'room' ? (reduce || !scene ? 'review' : 'walk') : r.step)
  }
  root.addEventListener('click', (e) => {
    e.stopPropagation()
    const key = e.target.closest('[data-shift]')?.dataset.shift
    if (!key) return
    const [a, arg] = key.split(':')
    if (a === 'visit' && mode === 'done' && live && same(b.live, b.draft))
      return close('roomVisit:' + i + ':' + r.events[0].room.no)
    if (a === 'dinner' && live && mode === 'done') return close('dinner')
    if (a === 'exit') return close()
    if (a === 'list') {
      usingList = !usingList
      return draw()
    }
    if (a === 'boost' && mode === 'room' && r.rush) {
      use = !use
      return draw()
    }
    if (a === 'next' && mode === 'review') return set(r.step)
    if (a === 'skip' && mode === 'walk') return set('review')
    if (a === 'repeat' && mode === 'review') return set('walk')
    if (a === 'retry' && !live && mode === 'done') {
      moves = []
      use = false
      r = review(day)
      return set(r.step)
    }
    if (a === mode && ['team', 'sale', 'room'].includes(a)) take(Number(arg) + (use ? 3 : 0))
  })
  draw()
  return (dt) => {
    if (closed) return
    if (!usingList) t += dt
    if (mode === 'walk' && t >= length) {
      chime()
      set('review')
    }
    if (mode === 'walk' && !usingList) desk.querySelector('i').style.width = (t / length) * 100 + '%'
    const shot = direct(day, r, mode, mode === 'review' ? length : t)
    if (shot.label !== previous) {
      caption.textContent = shot.label
      previous = shot.label
    }
    if (!scene) return
    try {
      if (floor !== shot.f) {
        floor = shot.f
        scene.inside(floor, -1, true, day.rooms)
      }
      scene.frame(usingList ? 0 : dt, {}, shot)
    } catch (err) {
      console.error(err)
      scene.dispose()
      scene = null
      root.classList.add('duFlat')
    }
  }
}
