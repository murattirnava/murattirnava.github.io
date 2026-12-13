import * as G from './galas.js'
import * as E from './engine.js'
import { icon as I } from './icons.js'
const tl = E.money,
  plus = (n) => (n > 0 ? '+' : '') + tl(n)
const tag = (t) => '<small class="gTag">' + t + '</small>'
const row = (t, v) => '<div class="line"><span>' + t + '</span><b>' + v + '</b></div>'
const p = (t) => '<p>' + t + '</p>'
const button = (k, t, cl = 'secondary') =>
  '<button class="action ' + cl + '" data-act="' + k + '">' + t + '</button>'
const card = (t) => '<div class="gCard">' + t + '</div>'
const img = (i) => '<div class="gStill gPic' + i + '"></div>'
const head = (i, text) =>
  '<div class="gHead">' + img(i) + '<div>' + tag(text) + '<h2>' + G.program[i].name + '</h2></div></div>'
function nav(s, tab) {
  return (
    '<div class="gNav">' +
    ['Davet', 'Rozetler', 'Arşiv']
      .map(
        (l, i) =>
          '<button data-act="open:' +
          ['gala', 'badges', 'archive'][i] +
          '" class="' +
          (tab === i ? 'chosen' : '') +
          '">' +
          l +
          '</button>',
      )
      .join('') +
    '</div>'
  )
}
export function result(r) {
  const c = G.program[r.id]
  const tips = c.match.flatMap((n, i) => (r.plan[i] === n ? [] : [G.sets[i][n][0] + ' seç (+10)']))
  if (!r.city) tips.push('Meydandan teslim al (+6)')
  if (!r.sea) tips.push('Tekne turunu bitir (+6)')
  if (r.choice !== c.best) tips.push(c.options[c.best] + ' (+' + (r.choice === 2 ? 14 : 8) + ')')
  if (r.hits < 3) tips.push('Zamanlama (+' + (3 - r.hits) * 4 + ')')
  const text =
    r.choice === c.best && r.stars >= 4
      ? c.praise
      : r.match < 2
        ? 'İstediğimiz atmosferi bulamadık. Özellikle hazırlık notlarımızın dikkate alınmasını beklerdik.'
        : r.stars >= 4
          ? 'İskeleden ayrılmak istemedik. Ekip son dakikaya kadar bizimleydi.'
          : 'Mekân harikaydı. Programdaki aksaklıkları konuklarımız da fark etti.'
  return (
    head(
      r.id,
      E.calendar(r.day).toLocaleUpperCase('tr') + '  /  ' + (r.auto ? 'EKİP YÖNETTİ' : 'SEN YÖNETTİN'),
    ) +
    card(
      '<div class="gStars">' +
        '★'.repeat(r.stars) +
        '<span>' +
        '★'.repeat(5 - r.stars) +
        '</span><b>' +
        r.score +
        ' / 100</b></div><blockquote>“' +
        text +
        '”</blockquote>' +
        tag(c.client) +
        (r.award
          ? '<div class="gAward">' +
            I('Award', 24) +
            '<span><b>' +
            c.badge +
            ' kazandın</b><br>' +
            c.perk +
            '</span></div>'
          : '') +
        row('Karşılanan talep', r.match + ' / 3') +
        row('Sahne zamanlaması', r.hits + ' / 3') +
        row('Saha görevleri', Number(r.city) + Number(r.sea) + ' / 2') +
        row('Kritik karar', c.options[r.choice]) +
        (tips.length
          ? p(
              (r.score < 90 ? 'Beş yıldıza ' + (90 - r.score) + ' puan kaldı. ' : '') +
                'Gelişim önerileri · ' +
                tips.join(' · '),
            )
          : ''),
    ) +
    card(
      row('Sözleşme', tl(r.price)) +
        row('Hazırlık ve operasyon', tl(-r.cost)) +
        row(r.extra < 0 ? 'Kesinti' : 'Hizmet primi', plus(r.extra)) +
        '<hr>' +
        row('Davet neti', plus(r.net)) +
        row('Önceden alınan avans', tl(r.price / 4)) +
        row('Son kasa hareketi', plus(r.net - r.price / 4)) +
        p('Davetler kasa hareketlerinde takip edilir. Oda faaliyet kârına eklenmez.'),
    )
  )
}
export function invite(s, id) {
  const g = G.record(s),
    b = g.booking,
    i = g.count % 4,
    c = G.client(s)
  if (id === 'badges')
    return (
      nav(s, 1) +
      tag('İSKELE KOLEKSİYONU') +
      '<h2>Dört imza</h2>' +
      p(
        '90 puanla beş yıldız kazan. Her rozet sonraki organizasyonların giderlerini kalıcı olarak azaltır.',
      ) +
      G.program
        .map((v, j) =>
          card(
            '<div class="gCollection">' +
              img(j) +
              '<div>' +
              tag(g.medals & (1 << j) ? 'KAZANDIN' : 'KİLİTLİ') +
              '<h3>' +
              I(v.icon, 16) +
              ' ' +
              v.badge +
              '</h3>' +
              p(v.name) +
              '</div></div>' +
              p(v.perk),
          ),
        )
        .join('')
    )
  if (id === 'archive')
    return (
      nav(s, 2) +
      tag('TOPLAM ' + g.count + ' DAVET') +
      '<h2>' +
      plus(g.net) +
      '</h2>' +
      p('Son 12 davetin sonuçları burada kalır.') +
      g.history
        .map(
          (r, j) =>
            '<details class="gCard" ' +
            (!j ? 'open' : '') +
            '><summary>' +
            G.program[r.id].name +
            ' · ' +
            plus(r.net) +
            '</summary>' +
            button('replay:' + j, 'Sahneyi yeniden izle', 'secondary') +
            result(r) +
            '</details>',
        )
        .join('')
    )
  if (id === 'galaIssue' && b) {
    return (
      head(i, 'SON DAKİKA') +
      card(
        tag('KRİTİK KARAR') +
          '<h2>Telefonun çalıyor</h2>' +
          p(c.issue) +
          p('Seçimin hazırlık planını kesinleştirir. Sahneye döndüğünde kaldığın yerden devam edersin.') +
          c.options
            .map((v, k) =>
              button('resolve:' + k, v + ' · ' + (G.issueCosts[k] ? tl(G.issueCosts[k]) : 'Ücretsiz')),
            )
            .join(''),
      ) +
      button('open:gala', 'Planı yeniden incele', 'roadPlain')
    )
  }
  if (!b && !G.open(s))
    return (
      nav(s, 0) +
      tag('SIRADAKİ DAVET  /  ' + E.calendar(g.next)) +
      '<h2>' +
      c.name +
      '</h2>' +
      p('Otelde günü bitirerek takvimi ilerlet.') +
      result(g.history[0]) +
      button('open:close', 'Gün kapanışına git', 'primary')
    )
  const header = nav(s, 0) + head(i, c.client.toLocaleUpperCase('tr') + '  /  ' + c.count + ' KİŞİ')
  if (!b)
    return (
      header +
      card(
        tag(g.counter ? 'KARŞI TEKLİF' : 'MİSAFİRİN NOTU') +
          '<blockquote>' +
          (g.counter
            ? '“Bu fiyat bütçemizi aşıyor. Aşağıdaki tutarı kabul ederseniz bugün imzalayalım.”'
            : c.wishes) +
          '</blockquote>' +
          p(
            'İmzada %25 avans alırsın. Bugün dâhil üç oyun günün var. Son kapanışa kadar sahneye çıkmazsan ekip daveti tamamlar.',
          ),
      ) +
      tag(g.counter ? 'MÜŞTERİNİN SON FİYATI' : 'SÖZLEŞME BEDELİNİ SEÇ') +
      '<div class="gPrices">' +
      G.prices(s)
        .slice(0, g.counter ? 1 : 3)
        .map(
          (v, k) =>
            '<button data-act="quoteGala:' +
            k +
            '"><b>' +
            tl(v) +
            '</b><small>%' +
            G.chance(s, k) +
            ' kabul</small></button>',
        )
        .join('') +
      '</div>' +
      p(
        'Reddedilen teklifin ardından yalnızca en düşük bedelle anlaşabilirsin. Davet tamamen isteğe bağlıdır.',
      ) +
      card(
        row(
          'İlk planın gideri',
          tl(G.costs({ ...s, gala: { ...g, booking: { plan: [0, 0, 0], choice: -1 } } }, E).total),
        ) +
          p(
            'Şehir ve tekne görevleriyle dış hizmet giderlerinden tasarruf edebilirsin. Seçtiğin menü, müzik ve dekor maliyeti değiştirir.',
          ),
      )
    )
  const cost = G.costs(s, E),
    deadline = b.start + 2
  const ready = button(
    'perform',
    I('Music', 17) + (b.choice < 0 ? 'Geceyi başlat' : 'Sahneye dön · ' + b.step + ' / 3'),
    'primary',
  )
  const budget = card(
    tag('BÜTÇE  /  ' + E.calendar(s.day)) +
      row('Anlaşma', tl(b.price)) +
      row('Alınan avans', tl(b.price / 4)) +
      row('Menü, müzik ve dekor', tl(cost.items.reduce((a, v) => a + v))) +
      row('Ekip ve kurulum', tl(cost.labor)) +
      row('Dış hizmetler', tl(cost.city + cost.sea)) +
      (cost.rain ? row('Yağmur tentesi', tl(cost.rain)) : '') +
      (cost.issue ? row('Ek talep', tl(cost.issue)) : '') +
      '<hr>' +
      row('Prim öncesi net', plus(b.price - cost.total)) +
      p('Sonuca göre 31.000 ₺ kesinti ile 23.000 ₺ prim arasında değişir.'),
  )
  if (b.choice >= 0) return header + card(tag('SAHNE HAZIR') + p(c.options[b.choice]) + ready) + budget
  const task = (k, icon, text, act, v) =>
    '<button class="gTask" data-act="' +
    act +
    '" ' +
    (b[k] ? 'disabled' : '') +
    '>' +
    I(b[k] ? 'Check' : icon, 21) +
    '<span>' +
    text +
    '<small>' +
    (b[k] ? 'Hazır · dış hizmete gerek yok' : tl(v) + ' tasarruf') +
    '</small></span>' +
    (!b[k] ? I('ChevronRight', 17) : '') +
    '</button>'
  return (
    header +
    card(
      tag('SON GECE  /  ' + E.calendar(deadline)) +
        '<blockquote>' +
        c.wishes +
        '</blockquote>' +
        row('Prim öncesi net', plus(b.price - cost.total)),
    ) +
    G.groups
      .map(
        (v, j) =>
          '<div class="gOptions">' +
          row(v, tl(cost.items[j])) +
          '<div>' +
          G.sets[j]
            .map(
              ([label], k) =>
                '<button class="' +
                (b.plan[j] === k ? 'chosen' : '') +
                '" data-act="gSet:' +
                j +
                ':' +
                k +
                '">' +
                label +
                '</button>',
            )
            .join('') +
          '</div></div>',
      )
      .join('') +
    card(
      tag('SAHA GÖREVLERİ  /  İSTEĞE BAĞLI') +
        task('city', 'CarFront', c.cargo + ' · Kale meydanı', 'city:8:gala', cost.city) +
        task(
          'sea',
          'Sailboat',
          c.boat + ' · ' + (c.route ? 'Fener' : 'Turkuaz koy'),
          'launch:' + c.route + ':gala',
          cost.sea,
        ) +
        p(
          'Meydana vardığında teslimat alınır. Tekne turunda iskeleye dönmen gerekir. Serbest turlar da geçerli. Yapmadığın işleri ekip ücretle üstlenir.',
        ),
    ) +
    ready +
    budget
  )
}
export function confirmPrice(s, n) {
  const c = G.client(s),
    price = G.prices(s)[n]
  return (
    head(G.record(s).count % 4, 'TEKLİF ONAYI') +
    card(
      row('Sözleşme', tl(price)) +
        row('İmza avansı', tl(price / 4)) +
        row('Kabul şansı', '%' + G.chance(s, n)) +
        p(
          'Teklif kabul edilirse anlaşma kesinleşir. Son gece ' +
            E.calendar(s.day + 2) +
            '. Tüm tutarlar oyun parasıdır.',
        ) +
        button('offerGala:' + n, 'Teklifi gönder', 'primary') +
        button('open:gala', 'Geri dön'),
    )
  )
}
