import {profiles} from './stays.js'
import * as D from './supper.js'
import * as E from './engine.js'
import { cast } from './night.js'
import { icon as I } from './icons.js'
import { terrace } from './terrace.js'
const btn = (k, text, cl = '') => '<button class="' + cl + '" data-meal="' + k + '">' + text + '</button>'
const tl = E.money
const star = (n) => '★'.repeat(n) + '☆'.repeat(5 - n)
const hot = (q) => D.stations[q.station]
const avatar = (q) => '<span class="nFace nF' + q.id + '"></span>'
const seat = (q, j) => 'Masa ' + (j + 1) + ' · ' + (q.main?profiles[q.id][0]:cast[q.id].name) + (q.room ? ' · ' + q.room : '')
export function restaurant(s, { save, leave, chime, reduce }) {
  let a = D.evening(s),
    r = D.run(a.plan, a.moves),
    practice = false,
    delivery = null,
    view = '1',
    garnishing = false,
    position = 0,
    pan = 0,
    help = false,
    closed = false,
    world
  const root = document.createElement('div')
  root.id = 'supper'
  root.innerHTML =
    '<section class="suStage"><canvas aria-label="Marea sahil restoranı"></canvas><header></header><div class="suViews"></div></section><section class="suPaper"></section>'
  document.body.append(root)
  document.getElementById('app').inert = true
  const canvas = root.querySelector('canvas'),
    head = root.querySelector('header'),
    tabs = root.querySelector('.suViews'),
    paper = root.lastChild
  function start() {
    try {
      world = terrace(canvas, r.orders, reduce)
    } catch {
      canvas.hidden = true
    }
  }
  function close(next) {
    if (closed) return
    closed = true
    world?.dispose()
    root.remove()
    document.getElementById('app').inert = false
    leave(next)
  }
  function camera() {
    tabs.innerHTML =
      delivery || garnishing
        ? ''
        : [
            ['wide', 'Teras'],
            ['kitchen', 'Mutfak'],
            ['0', '1'],
            ['1', '2'],
            ['2', '3'],
          ]
            .map(([k, label]) => btn('cam:' + k, label, k === String(view) ? 'on' : ''))
            .join('')
  }
  function choose(k, title, note, suffix) {
    return btn(
      k,
      '<span><b>' + title + '</b><small>' + note + '</small></span><strong>' + suffix + '</strong>',
      'suOption',
    )
  }
  function render() {
    head.innerHTML =
      btn('exit', I('X', 19)) +
      '<div><small>' +
      (practice ? 'PROVA' : 'MAREA · ' + s.day + '. GÜN') +
      '</small><b>' +
      D.time(r.minute) +
      ' · ' +
      r.deliveries.length +
      '/3 masa</b></div>' +
      btn('help', help ? I('ArrowLeft', 16) + ' Geri' : I('Info', 16) + ' Kurallar')
    root.classList.toggle('suRun', !!delivery && !help)
    camera()
    let html = ''
    if (help) {
      html =
        '<small>ŞEFİN NOTU</small><h2>İki tezgâh, üç masa</h2><p>Ocak ve soğuk tezgâh aynı anda çalışır. Aynı tezgâhtaki ikinci tabak sıraya girer. Sipariş göndermek saati ilerletmez.</p><p><b>Servis</b> dediğinde saat tabağın hazır olmasını bekler. Garson masaya giderken diğer yemekler pişmeye devam eder. Teslim saatini ve bekleme süresini her kartta görürsün.</p><p>Her tabak 1 yıldızla başlar. Vaktinde teslim +2, tazelik +2. Hazır tabak mutfakta ' +
        r.hold +
        ' dakikadan fazla kalırsa tazeliğini kaybeder. Her yıldız 650 ₺. Üç masadan da tam puan alırsan 4.800 ₺ ek gelir ve bir mühür kazanırsın.</p><p>Kadro ve misafir listesi ekibi seçtiğinde sabitlenir. Otelinin mutfak seviyesi her kademede hazırlığı 1 dakika kısaltır. Mutfak ekibinde en az 7 kişi varsa tazelik süresine 1 dakika eklenir. Karşılamada 5 yıldız verenler 800 ₺ ek bahşiş bırakır.</p><p>İmza tabak için ilk siparişi mutfağa gönder. Altın yayda sosu damlat. Her isabet 900 ₺ kazandırır. Bir akşamda tek tabağa üç damla ekleyebilirsin.</p><p>Günde bir servis yapabilirsin. Gelir ve giderler son masada hesaba geçer. Prova kaydını etkilemez. Üç mühürden sonra Altın Menü her servise 2.500 ₺ ekler.</p>' +
        btn('help', 'Sofraya dön', 'suMain')
    } else if (garnishing) {
      const n = r.dots.length
      const current = r.orders[r.signature >= 0 ? r.signature : D.eligible(r)]
      html =
        '<div class="suTag"><small>İMZA TABAK · ' +
        n +
        '/3</small><b>+' +
        tl(r.garnish) +
        '</b></div><h2>' +
        current.name +
        '</h2>'
      if (n < 3)
        html +=
          '<p>Hareketli boncuk altın yayın içine girip yeşile dönünce dokun. Her isabet 900 ₺.</p>' +
          btn('drop', 'Sosu damlat', 'suMain')
      else html += '<p>Sunum tamamlandı · ' + r.garnish / 900 + ' isabet. Bahşiş servis sonunda ödenir.</p>'
      html += btn('resume', 'Mutfağa dön', n < 3 ? 'suMinor' : 'suMain')
    } else if (delivery) {
      const q = r.orders[delivery.i],
        e = q.served
      html =
        '<div class="suLine">' +
        avatar(q) +
        '<span><b>' +
        seat(q, delivery.i) +
        '</b><small>' +
        q.name +
        ' · ' +
        D.time(e.at) +
        '</small></span>' +
        btn('skip', 'Atla ' + I('ChevronRight', 15)) +
        '</div><div class="suProgress"><i></i></div>'
    } else if (r.step === 'hire') {
      html =
        '<div class="suTag"><small>AKŞAM SERVİSİ · ' +
        (a.plan.master ? 'ALTIN MENÜ' : a.seals + '/3 MÜHÜR') +
        '</small>' +
        btn('trial', practice ? 'Kariyere dön' : 'Ücretsiz prova') +
        '</div><h2>Gün batımı sofrası</h2><p>Bu akşam ' +
        r.orders.filter((q) => !q.station).length +
        ' sıcak, ' +
        r.orders.filter((q) => q.station).length +
        ' soğuk sipariş var. Servis için ekibini seç.</p>'
      html += D.hires
        .map(([name, note, fee], j) => choose('hire:' + j, name, note, fee ? '−' + tl(fee) : 'Ücretsiz'))
        .join('')
    } else if (r.step === 'snag') {
      const [title, p, slow, cost, fast, fee] = D.incident(a.plan)
      const first = r.deliveries[0]
      html =
        '<div class="suTag"><small>İLK MASA · ' +
        first.served.stars +
        '/5 ★</small><b>' +
        D.time(r.minute) +
        '</b></div><h2>' +
        title +
        '</h2><p>' +
        p +
        '</p>'
      html += r.orders
        .filter((q) => !q.served)
        .map(
          (q) =>
            '<div class="suBrief"><b>' +
            q.name +
            '</b><span>' +
            (q.ready ? D.time(q.ready) + ' hazır' : 'Başlamadı') +
            ' · Son ' +
            D.time(q.due) +
            '</span></div>',
        )
        .join('')
      html +=
        choose('snag:0', slow, 'Saat ' + D.time(r.minute + cost) + ' olur', '+' + cost + ' dk') +
        choose('snag:1', fast, 'Zaman kaybetme', '−' + tl(fee))
    } else if (r.step === 'cook') {
      html =
        '<div class="suTag"><small>' +
        D.hires[r.hire][0] +
        '</small><b>' +
        r.stars +
        '/15 ★</b></div><p>' +
        (r.orders.some((q) => q.ready)
          ? 'Servis ' + r.travel + ' dk sürer. Hazır tabak en çok ' + r.hold + ' dk bekleyebilir.'
          : 'Önce siparişleri gönder. Ocak ve soğuk tezgâh aynı anda çalışır.') +
        '</p>'
      html += r.orders
        .map((q, i) => {
          const f = D.forecast(r, q),
            e = q.served,
            late = !f.punctual || !f.fresh
          let msg, cta
          if (e) {
            msg =
              D.time(e.at) +
              ' teslim · ' +
              (e.fresh ? 'Taze' : 'Bekledi') +
              ' · ' +
              (e.punctual ? 'Zamanında' : 'Geç')
            cta = '<strong>' + star(e.stars) + '</strong>'
          } else if (!q.ready) {
            msg = hot(q) + ' · ' + (f.start > r.minute ? 'Sırada · ' : '') + D.time(f.ready) + ' hazır'
            cta = btn('fire:' + i, 'Hazırla', 'suFire')
          } else {
            msg =
              'Teslim ' +
              D.time(f.at) +
              ' · ' +
              (f.punctual ? 'Vaktinde' : 'Geç') +
              ' · ' +
              (f.fresh ? 'Taze' : 'Bekledi')
            cta = btn('send:' + i, 'Servis', 'suSend')
          }
          return (
            '<div class="suTicket ' +
            (e ? 'served' : q.ready && late ? 'warn' : '') +
            '">' +
            btn(
              'cam:' + i,
              avatar(q) +
                '<span><small>' +
                seat(q, i) +
                '</small><b>' +
                q.name +
                '</b><em>' +
                msg +
                '</em></span>',
              'suLook',
            ) +
            '<div>' +
            (e ? '' : '<small>Son ' + D.time(q.due) + '</small>') +
            cta +
            '</div></div>'
          )
        })
        .join('')
      const next = D.eligible(r)
      if (world && next >= 0)
        html += btn(
          'art',
          I('Star', 14) + ' İmza tabak · ' + r.orders[next].name + ' · ' + r.dots.length + '/3',
          'suArt',
        )
    } else {
      html =
        '<small>' +
        (practice ? 'PROVA SONUCU' : 'SERVİS RAPORU') +
        ' · ' +
        r.stars +
        '/15 ★</small><h2>' +
        (r.perfect ? 'Üç masa, tam puan' : 'Hesap lütfen') +
        '</h2>'
      html += r.orders
        .map((q, i) =>
          btn(
            'cam:' + i,
            avatar(q) +
              '<span><b>' +
              seat(q, i) +
              '</b><small>' +
              q.name +
              ' · ' +
              D.time(q.served.at) +
              '</small></span><strong>' +
              star(q.served.stars) +
              '</strong>',
            'suLine',
          ),
        )
        .join('')
      html +=
        '<p>Satış ve bahşiş ' +
        tl(r.revenue) +
        ' · Gider ' +
        tl(r.cost) +
        (r.bonus ? ' · Bonus ' + tl(r.bonus) : '') +
        (r.garnish ? ' · Sunum +' + tl(r.garnish) : '') +
        '</p><div class="suTag"><b>' +
        (practice ? 'Örnek kazanç' : 'Kasaya geçen') +
        '</b><strong>+' +
        tl(r.net) +
        '</strong></div><p>' +
        (practice
          ? 'Kariyerin değişmedi.'
          : a.seals >= 3
            ? 'Altın Menü · ' + (a.plan.master ? '2.500 ₺ ek gelir' : 'Yarından itibaren +2.500 ₺')
            : a.seals + '/3 mühür · Üç tam puanlı akşamda Altın Menü açılır.') +
        '</p>' +
        btn('trial', practice ? 'Kariyere dön' : 'Prova yap', 'suMain') +
        btn(practice ? 'again' : 'exit', practice ? 'Tekrar dene' : 'Otele dön', 'suMinor')
    }
    paper.innerHTML = html
    paper.scrollTop = 0
  }
  function changePractice(flag) {
    practice = flag
    a = practice ? { ...D.evening(s), moves: [] } : D.evening(s)
    r = D.run(a.plan, a.moves)
    view = 'wide'
    pan = 0
    render()
  }
  function move(k) {
    const moves = [...a.moves, k],
      next = D.run(a.plan, moves)
    if (!next) return
    if (!practice) {
      if (!D.play(s, k, E)) return
      save()
      a = D.evening(s)
    } else a = { ...a, moves }
    r = next
    pan = 0
    if (k >= 7 && k <= 9) {
      view = String(k - 7)
      if (world && !reduce) delivery = { i: k - 7, t: 0 }
    } else view = k <= 3 ? 'wide' : 'kitchen'
    chime(r.perfect)
    render()
  }
  root.addEventListener('click', (e) => {
    e.stopPropagation()
    const key = e.target.closest('[data-meal]')?.dataset.meal
    if (!key) return
    const [action, value] = key.split(':'),
      index = Number(value)
    if (action === 'exit') return close()
    if (action === 'help') {
      help = !help
      return render()
    }
    if (help) return
    if (action === 'skip') {
      delivery = null
      return render()
    }
    if (delivery) return
    if (action === 'art' && world && D.eligible(r) >= 0) {
      position = 0
      garnishing = true
      return render()
    }
    if (action === 'resume') {
      garnishing = false
      return render()
    }
    if (garnishing) {
      if (action === 'drop' && D.eligible(r) >= 0) move(12 + 72 * D.eligible(r) + Math.floor(position))
      return
    }
    if (action === 'cam') {
      view = value
      pan = 0
      return camera()
    }
    if (action === 'trial') return changePractice(!practice)
    if (action === 'again') return changePractice(true)
    const off = { hire: 0, fire: 4, send: 7, snag: 10 }[action]
    if (off !== undefined) move(off + index)
  })
  let drag
  canvas.addEventListener('pointerdown', (e) => {
    drag = [e.clientX, pan]
    canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove', (e) => {
    if (drag) pan = E.clamp(drag[1] + (drag[0] - e.clientX) * 0.012, -1.9, 1.9)
  })
  canvas.addEventListener('lostpointercapture', () => (drag = null))
  start()
  render()
  return (dt) => {
    if (closed) return
    if (delivery && !help && (delivery.t += dt) > 4.8) {
      delivery = null
      chime()
      render()
    }
    if (!world) return
    try {
      if (garnishing && !help && r.dots.length < 3) {
        position = (position + dt * (reduce ? 10 : 21 + 4 * r.dots.length)) % 72
        paper
          .querySelector('[data-meal="drop"]')
          ?.classList.toggle('suHit', D.hit(r.dots.length, Math.floor(position)))
      }
      world.frame(help ? 0 : dt, r, view, delivery, pan, garnishing ? Math.floor(position) : null)
    } catch (err) {
      console.error(err)
      world.dispose()
      world = null
      canvas.hidden = true
      garnishing = false
      render()
    }
    if (delivery && !help) paper.querySelector('i').style.width = (delivery.t / 4.8) * 100 + '%'
  }
}
