import * as N from './night.js'
import * as E from './engine.js'
import { icon as I } from './icons.js'
import { keyRack } from './keys.js'
const cash = (v) => (v > 0 ? '+' : '') + E.money(v)
const btn = (k, t, cl = '', disabled = false) =>
  '<button data-n="' + k + '" class="' + cl + '" ' + (disabled ? 'disabled' : '') + '>' + t + '</button>'
const tool = (k, t, icon) =>
  '<button data-n="' + k + '" aria-label="' + t + '" class="nRound">' + I(icon, 20) + '</button>'
const face = (i, cl = '') => '<div class="nFace nF' + i + ' ' + cl + '"></div>'
const cap = (t) => '<small class="nCap">' + t + '</small>'
const chips = (i) => N.rooms[i].features.map((f) => N.labels[f]).join(' · ')
const receipt = (label, value) =>
  '<div class="nLine"><span>' + label + '</span><strong>' + value + '</strong></div>'
const main = (k, t, disabled = false) => btn(k, t, 'nMain primary', disabled)
export function reception(s, opts) {
  const root = document.createElement('section'),
    app = document.getElementById('app'),
    controller = new AbortController()
  root.id = 'reception'
  app.inert = true
  document.body.append(root)
  const ids = N.lineup(s),
    count = N.gold(s) >= 3 ? 5 : 4
  const waiting = () => ids.filter((i) => !N.table(s).some((g) => g.id === i))
  let art = 0,
    id = waiting()[0],
    room = -1,
    treat = -1,
    tab = opts.book ? 'book' : id === undefined ? 'end' : 'desk',
    last,
    active = true,
    t = 0,
    rack
  const canvas = document.createElement('canvas')
  const current = () => N.table(s)
  const guests = () => s.night || N.empty()
  const intro = () => cap('MAREA · ' + E.calendar(s.day)) + '<h2>Gece Vardiyası</h2>'
  const job = () => {
    const j = guests().job
    if (!j) return ''
    const c = N.cast[j.id],
      q = E.quote(s),
      ok = N.ready(s, q, j.id)
    const state = [
      '%' + E.number(q.occ * 100, 1),
      ['Kahvaltı', 'Yarım pansiyon', 'Şef menüsü'][s.menu],
      ['Ekonomik', 'Klasik', 'İmza'][s.service],
      '%' + E.number(s.condition, 1),
      (s.pool ? 'Açık' : 'Kapalı') + ' · ' + s.staff[2] + ' kişi',
      '%' + E.number(s.morale, 1),
    ][j.id]
    return (
      '<div class="nCard nContract">' +
      cap('SÖZÜN VAR · ' + E.calendar(j.due) + ' KAPANIŞI') +
      '<h3>' +
      c.project +
      '</h3><p>' +
      c.goal +
      '</p>' +
      receipt('Bugünkü durum', state) +
      receipt(ok ? 'Şu an hazır' : 'Henüz hazır değil', cash(c.pay)) +
      btn('go:' + c.link, 'Otel ayarına git ' + I('ArrowRight', 16), 'nGhost') +
      (j.id === 4 ? btn('go:pool', 'Havuzu yönet', 'nGhost') : '') +
      '</div>'
    )
  }
  const pictures = [
    'Sabahın ilk karesi',
    'Pupa yelken',
    'Son nota',
    'Avluda ışık',
    'Mavi kulvar',
    'Sahneden sonra',
  ]
  const print = (i) => '<div class="nPrint nF' + i + '"></div>'
  function painting() {
    const c = N.cast[art]
    return (
      '<div class="nPage">' +
      cap('MAREA · HATIRA KOLEKSİYONU') +
      '<h2>' +
      pictures[art] +
      '</h2><div class="nFrame">' +
      print(art) +
      '</div><p>“' +
      c.yes +
      '”</p>' +
      cap(c.name) +
      '<br>' +
      main('go:wall', '3B salondaki duvarı gör') +
      btn('book', 'Deftere dön', 'nGhost') +
      '</div>'
    )
  }
  function book() {
    const h = guests(),
      gold = N.gold(s)
    return (
      '<div class="nPage">' +
      cap('ÖN BÜRO · ' + gold + ' / 6 ALTIN ANAHTAR') +
      '<h2>Misafir defteri</h2>' +
      job() +
      '<div class="nCard">' +
      cap('İMZA SÜİTİ · HATIRA DUVARI') +
      '<div class="nGallery">' +
      N.cast
        .map(
          (c, i) =>
            '<button data-n="art:' +
            i +
            '" aria-label="' +
            c.name +
            ' · ' +
            pictures[i] +
            '" ' +
            (h.keys & (1 << i) ? '>' + print(i) : 'disabled>' + I('KeyRound')) +
            '</button>',
        )
        .join('') +
      '</div>' +
      (gold
        ? btn('go:wall', '3B salondaki duvarı gör ' + I('ArrowRight', 16), 'nGhost')
        : '<p>Bir ortaklığı başarıyla tamamladığında ilk fotoğrafını asacağız.</p>') +
      (gold === 6
        ? '<h3>Kurucunun mektubu</h3><p>“Altı boş çerçeve bırakmıştım. İlkini kimin dolduracağını hep merak ettim. Şimdi her biri birinin geri dönme sebebi. Anahtar sende kalsın.”</p>'
        : '') +
      '</div>' +
      '<div class="nCard">' +
      receipt('Gece vardiyaları · toplam net', cash(h.net)) +
      '<p>Her konuğun iki oda tercihini ve istediği hizmeti bul. Tam isabetle üç yıldız alırsın. Her oda bir kez verilir. Sıradaki portrelere dokunarak önce kiminle ilgileneceğini seçebilirsin.</p>' +
      '<p>Aynı misafiri art arda kusursuz ağırlarsan her seferinde 1.100 ₺ daha kazanırsın. Seri primi 5.500 ₺ ile sınırlı. Üç girişten sonra devam eden işin yoksa bir ortaklık seçebilirsin.</p>' +
      receipt('3 farklı ortaklık', gold >= 3 ? '501 açık' : '501 · İmza süiti') +
      receipt('6 farklı ortaklık', gold === 6 ? 'Aktif · +5 puan' : 'Doğrudan satış +5 puan') +
      '<p>Her başarılı ortak ilk seferde bir altın anahtar verir. 501 her oda isteğini karşılar ve 3.500 ₺ ek gelir sağlar.</p></div>' +
      N.cast
        .map((c, i) => {
          const v = h.visits[i]
          return (
            '<article class="nCard"><div class="nWho">' +
            face(i) +
            '<div>' +
            cap(c.role) +
            '<h3>' +
            c.name +
            '</h3></div>' +
            (h.keys & (1 << i) ? I('KeyRound', 24) : '') +
            '</div>' +
            (v.times
              ? '<p>' +
                chips(c.room) +
                ' · ' +
                c.project +
                '</p>' +
                receipt('Son ziyaret · ' + E.calendar(v.last), N.rooms[v.room].no + ' / ' + v.score + ' ★') +
                receipt('Ziyaret · ' + v.times, 'Seri ' + v.streak + ' / 5')
              : '<p>Henüz tanışmadınız.</p>') +
            '</article>'
          )
        })
        .join('') +
      (h.history.length ? '<h3>Ortaklık mektupları</h3>' : '') +
      h.history
        .map((r) => {
          const c = N.cast[r.id]
          return (
            '<article class="nCard">' +
            cap(E.calendar(r.day) + ' · ' + c.name) +
            '<p>“' +
            (r.paid ? c.yes : c.no) +
            '”</p>' +
            receipt(c.project, cash(r.paid - c.fee)) +
            '</article>'
          )
        })
        .join('') +
      main('return', 'Vardiyaya dön') +
      '</div>'
    )
  }
  function end() {
    const h = guests()
    return (
      '<div class="nPage">' +
      cap(E.calendar(s.day) + ' · 3 / 3 GİRİŞ') +
      '<h2>Son anahtar</h2><div class="nCard">' +
      current()
        .map((r) => receipt(N.cast[r.id].name + ' · ' + r.score + ' ★', cash(r.value)))
        .join('') +
      receipt('Vardiya ek geliri', cash(E.sum(current().map((v) => v.value)))) +
      '</div>' +
      (h.job
        ? job() + '<p>Aynı anda bir ortaklık yürütebilirsin. Yeni teklifler sonraki vardiyada gelir.</p>'
        : N.offered(s).length
          ? '<h3>Yarın için bir ortak seç</h3><p>Hazırlık masrafını şimdi ödersin. Yarın kapanışta hedef tutmazsa ödeme alamazsın. Kullanmadığın teklifler bu gece biter.</p>' +
            N.offered(s)
              .map(({ id: i }) => {
                const c = N.cast[i]
                return (
                  '<article class="nCard"><div class="nWho">' +
                  face(i) +
                  '<div>' +
                  cap(c.name) +
                  '<h3>' +
                  c.project +
                  '</h3></div>' +
                  (h.keys & (1 << i) ? I('KeyRound') : '') +
                  '</div><p>“' +
                  c.pitch +
                  '”</p>' +
                  receipt('Hedef', c.goal) +
                  receipt('Başarı ödemesi', cash(c.pay)) +
                  main(
                    'sign:' + i,
                    s.cash < c.fee ? 'Yetersiz kasa' : 'Anlaş · ' + cash(-c.fee),
                    s.cash < c.fee,
                  ) +
                  '</article>'
                )
              })
              .join('')
          : '<p>Bu gece üç yıldız alan misafir olmadı. Yarın yeni bir şansın var.</p>') +
      main('go:close', 'Gün kapanışına git') +
      '</div>'
    )
  }
  function draw() {
    const atDesk = tab === 'desk' || tab === 'score'
    root.className = atDesk ? 'nDesk' : 'nJournal'
    const back =
      tab === 'art'
        ? tool('book', 'Deftere dön', 'ArrowLeft')
        : tab === 'book'
          ? tool('return', 'Vardiyaya dön', 'ArrowLeft')
          : tool('exit', 'Otele dön', 'X')
    root.innerHTML =
      '<div class="nShell"><div class="nBar">' +
      back +
      '<div>' +
      intro() +
      '</div>' +
      (tab === 'book' || tab === 'art'
        ? tool('exit', 'Otele dön', 'X')
        : tool('book', 'Misafir defteri', 'BookOpen')) +
      '</div><div class="nContent"></div></div>'
    const area = root.querySelector('.nContent')
    if (!atDesk) {
      area.innerHTML = tab === 'art' ? painting() : tab === 'book' ? book() : end()
      return
    }
    const c = N.cast[id],
      r = N.request(s, id)
    const queue = ids
      .map(
        (i) =>
          '<button data-n="pick:' +
          i +
          '" aria-label="' +
          N.cast[i].name +
          '" class="nAvatar ' +
          (i === id ? 'selected' : '') +
          '" ' +
          (tab !== 'desk' || !waiting().includes(i) ? 'disabled' : '') +
          '>' +
          face(i) +
          (waiting().includes(i) ? '' : I('Check', 18)) +
          '</button>',
      )
      .join('')
    const completed = tab === 'score'
    const title = completed
      ? last.score + ' / 3 ★'
      : r.previous?.times
        ? 'Ziyaret ' + (r.previous.times + 1)
        : c.role
    const quote = completed
      ? last.score === 3
        ? c.love
        : last.score === 2
          ? 'Neredeyse tam istediğim gibi. Bir ayrıntı eksik kaldı.'
          : 'Keşke notumuza bir daha baksaydınız.'
      : r.text
    area.innerHTML =
      '<div class="nHero">' +
      face(id, 'nPortrait') +
      '<div class="nQueue">' +
      queue +
      '</div>' +
      '<div class="nQuote">' +
      cap(title) +
      '<h1>' +
      c.name +
      '</h1><p>“' +
      quote +
      '”</p></div></div><div class="nPanel"></div>'
    const panel = area.querySelector('.nPanel')
    if (completed) {
      panel.innerHTML =
        '<div class="nDone">' +
        cap('ODA ' + N.rooms[last.room].no + ' · ' + N.treats[last.treat]) +
        '<h2>' +
        cash(last.value) +
        '</h2>' +
        receipt('İstenen oda', chips(c.room)) +
        receipt('İstenen hizmet', N.treats[(c.perk + guests().visits[id].times - 1) % 3]) +
        '<p>' +
        (last.score === 3
          ? 'Misafir memnun. Seri ' + guests().visits[id].streak + ' / 5.'
          : 'Sıradaki ziyaret için tercihler deftere işlendi.') +
        '</p></div>' +
        main('next', waiting().length ? 'Sıradaki misafir' : 'Vardiyayı değerlendir')
      return
    }
    if (current().length >= E.quote(s).count) {
      panel.innerHTML =
        '<h3>Bugün başka rezervasyon yok</h3><p>Giriş sayısı Bodrum otelindeki doluluğa bağlı.</p>' +
        main('go:rates', 'Fiyatları incele')
      return
    }
    const repeat = r.previous?.times
    panel.innerHTML =
      '<div class="nHint">' +
      cap('01 · Oda seç') +
      '<span>' +
      (repeat ? chips(c.room) : 'Giriş ' + (current().length + 1) + ' / 3') +
      '</span></div>' +
      '<div class="nRack" style="--n:' +
      count +
      '">' +
      N.rooms
        .slice(0, count)
        .map((v, i) => {
          const busy = current().some((x) => x.room === i)
          return btn(
            'room:' + i,
            '<span class="nNumber">' +
              (busy ? I('Check', 23) : v.no) +
              '</span><span>' +
              (busy ? 'Dolu' : i === 4 ? 'İmza süiti' : v.features.map((k) => N.labels[k]).join('<br>')) +
              '</span>',
            'nSlot',
            busy,
          )
        })
        .join('') +
      '</div><div class="nHint">' +
      cap('02 · Hizmet seç') +
      (guests().job
        ? btn('book', 'Sözün var ' + I('ChevronRight', 14), 'nAlert')
        : btn('book', 'Defter ' + N.gold(s) + '/6', 'nAlert')) +
      '</div><div class="nTreats">' +
      N.treats.map((v, i) => btn('treat:' + i, I(['Coffee', 'Clock', 'CarFront'][i], 17) + v)).join('') +
      '</div>' +
      main('give', 'Anahtarı ver', true)
    const board = panel.querySelector('.nRack')
    board.append(canvas)
    if (rack === undefined)
      try {
        rack = keyRack(canvas, count, opts.reduce)
      } catch {
        rack = null
      }
    board.classList.toggle('n3d', !!rack)
    rack?.refresh()
    update()
  }
  function update() {
    for (const group of ['room', 'treat']) {
      root
        .querySelectorAll('[data-n^="' + group + ':"]')
        .forEach((b, i) => b.setAttribute('aria-pressed', String(i === (group === 'room' ? room : treat))))
    }
    const give = root.querySelector('[data-n=give]')
    give.disabled = room < 0 || treat < 0
    give.textContent = (room >= 0 ? N.rooms[room].no + ' · ' : '') + 'Anahtarı ver'
  }
  function quit(link = '') {
    if (!active) return
    active = false
    controller.abort()
    rack?.dispose()
    root.remove()
    app.inert = false
    opts.leave(link)
  }
  function act(key) {
    const [a, b] = key.split(':'),
      i = Number(b)
    if (a === 'exit' || a === 'go') return quit(b)
    if (a === 'art') {
      art = i
      tab = 'art'
    } else if (a === 'book') tab = 'book'
    else if (a === 'sign') {
      if (!N.sign(s, i, E)) return
      opts.save()
      opts.chime(true)
    } else if (a === 'return') {
      tab = last ? 'score' : id === undefined ? 'end' : 'desk'
    } else if (a === 'next' || a === 'pick') {
      id = a === 'pick' ? i : waiting()[0]
      last = null
      room = treat = -1
      tab = id === undefined ? 'end' : 'desk'
    } else if (a === 'room' || a === 'treat') {
      if (a === 'room') room = i
      else treat = i
      opts.chime()
      update()
      return
    } else if (a === 'give') {
      last = N.serve(s, id, room, treat, E)
      if (!last) return
      tab = 'score'
      opts.save()
      opts.chime(last.score === 3)
    }
    draw()
  }
  root.addEventListener(
    'click',
    (e) => {
      e.stopPropagation()
      const b = e.target.closest('[data-n]')
      if (b && !b.disabled) act(b.dataset.n)
    },
    { signal: controller.signal },
  )
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape' && !e.repeat) act(tab === 'book' ? 'return' : 'exit')
    },
    { signal: controller.signal },
  )
  draw()
  return (dt) => {
    t += dt
    if (rack && tab === 'desk' && canvas.isConnected) {
      try {
        rack.paint(
          t,
          room,
          current().map((x) => x.room),
        )
      } catch {
        rack.dispose()
        rack = null
        canvas.parentElement.classList.remove('n3d')
      }
    }
  }
}
