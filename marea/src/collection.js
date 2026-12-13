import * as S from './season.js'
import * as E from './engine.js'
import { money as tl, pct, number as num, calendar, sum } from './engine.js'
import { icon as I } from './icons.js'

export const atlas = (id) => 'assets/coast/' + (id % 10) + '.webp'
export function facade(id) {
  const type = E.tier(id)
  return `<span class="facade"><i style="background-image:url('${atlas(id)}');background-position:${type % 2 ? 99.5 : 0.5}% ${type >= 2 ? 99.5 : 0.5}%"></i></span>`
}
const localDescriptions = [
  'Marinadan kalkan guletlerle sakin koylara yelken açılıyor.',
  'Badem ağaçlarının altında yerel üreticilerle tadım sofraları kuruluyor.',
  'Rüzgârlı koyda ilk kez sörf yapacak misafirlere ders veriliyor.',
  'Dalış ekibi küçük grupları sabah teknesiyle açık denize çıkarıyor.',
  'Misafirler lagünün sakin sularında rehberli bir geziye katılıyor.',
  'Plajda özel servisli gölgelikler günlük rezerve ediliyor.',
  'Gün batımının ardından terasta akustik konser başlıyor.',
  'Sabah yürüyüşü çam ormanından geçip tenha bir koyda bitiyor.',
  'Zeytinyağı tadımında misafirlere yerel üreticiler eşlik ediyor.',
  'Rehberler günün ilk ışığıyla kanyon rotasına çıkıyor.',
]
export const branchNav = [
  ['site', 'Hotel', 'Otelim'],
  ['priceDesk', 'TrendingUp', 'Fiyatlar'],
  ['local', 'Compass', 'Deneyim'],
  ['serviceDesk', 'Users', 'Hizmet'],
  ['works', 'Building2', 'Yatırım'],
  ['siteCash', 'ChartColumn', 'Finans'],
  ['chain', 'Globe', 'Zincir'],
]
export function collection(ui) {
  const { btn, action, box, section, line, tiles, tile, bar, p, positive, cash, signed } = ui
  let filter = -1,
    sort = 0
  const init = (kind, n) => {
    if (kind === 'class') filter = n
    if (kind === 'sort') sort = n
    if (kind === 'reset') filter = -1
  }
  const group = (buttons) => `<div class="buttons">${buttons.join('')}</div>`
  function welcome(id, rented) {
    const o = E.properties[id]
    return `<div class="handover">${I('KeyRound', 40)}<small>${rented ? '28 GECE KİRALANDI' : 'DEVİR TAMAMLANDI'}</small><h2>${o.name}</h2><p>${o.rooms} oda artık senin yönetiminde.</p></div>`
  }
  function hud(s, id, q) {
    const o = E.properties[id]
    return `<div class="overline">${I('MapPin', 15)} ${E.styles[E.tier(id)].toLocaleUpperCase('tr')} &nbsp; / &nbsp; ${o.rooms} ODA</div><h2>${o.name}</h2>
   <div class="heroInfo"><span>${q.sold} oda dolu</span> <i></i> ${btn('open:siteCash', signed(q.profit) + ' bugün ' + I('ArrowUpRight', 14))}</div>
   <div class="heroActions">${btn('open:site', I('SlidersHorizontal', 17) + ' Oteli yönet', 'glass')}${btn('switch:-1', I('ArrowLeft', 16) + ' Bodrum’a dön', 'glass')}</div>`
  }
  function gallery(s, tab) {
    const active = E.current(s)
    let list = E.properties.filter((o) =>
      tab === 1
        ? s.owned.includes(o.id)
        : tab === 2
          ? s.owners[o.id] != null
          : !s.owned.includes(o.id) && s.owners[o.id] == null,
    )
    list = list.filter((o) => filter < 0 || E.tier(o.id) === filter)
    const m = E.market(s),
      q = E.quote(s)
    const cards = list.map((o) => ({
      ...o,
      q: E.branchQuote(s, o.id, s.day, m),
      cost: E.packagePrice(s, o.id),
    }))
    cards.sort((a, b) =>
      sort === 1 ? b.q.profit - a.q.profit : sort === 2 ? b.rooms - a.rooms : a.cost - b.cost,
    )
    function card(o) {
      const id = o.id,
        owned = tab === 1,
        main = id === -1
      return btn(
        owned ? 'switch:' + id : 'property:' + id,
        `<div class="postcard">${main ? '<span class="originalHotel"></span>' : facade(id)}
    <small class="stamp">${I(main ? 'Star' : owned ? 'KeyRound' : s.owners[id] != null ? 'Award' : 'BedDouble', 14)}${main ? 'Ana otel' : s.work?.id === id ? 'Şantiyen' : owned ? (s.portfolio?.[id]?.until ? 'Kiralık' : 'Portföyüm') : E.rivals[s.owners[id]] || E.styles[E.tier(id)]}</small>
    <div class="cardName"><h2>${o.name}</h2><span>${o.rooms} oda &nbsp; · &nbsp; ${pct(o.q.occ)} doluluk</span></div></div>
    <div class="cardBase"><div><small>${owned ? 'Günlük kâr' : 'Devir bedeli'}</small><b>${owned ? signed(o.q.profit) : tl(o.cost)}</b></div>
    <span>${owned ? (active === id ? 'Aktif' : 'Geç') : 'İncele'} ${I('ArrowRight', 14)}</span></div>`,
        'propertyCard' + (id === active ? ' active' : ''),
      )
    }
    return `<div class="shelf">
    <div class="shelfTop"><div><small>MAREA &nbsp; / &nbsp; COLLECTION</small>
    <h2>Kıyıdaki oteller</h2></div>
    ${btn('open:rank', I('Award', 17) + ' Sıralama', 'rankLink')}</div>
    <div class="totals">${I('Building2', 16)} ${1 + s.owned.length} otel <i></i>${q.rooms + sum(s.owned.map((i) => E.properties[i].rooms))} oda<i></i>${I('Wallet', 15)} ${cash(s.cash)}</div>
    ${s.work ? action('design:' + s.work.id, 'Şantiye · ' + E.properties[s.work.id].name, 'Construction', 'secondary') : ''}
    <div class="options">${['Pazar', 'Otellerim', 'Rakipler'].map((v, i) => btn('tab:' + i, v + ' ' + [40 - s.owned.length - Object.keys(s.owners).length, s.owned.length + 1, Object.keys(s.owners).length][i], i === tab ? 'on' : '')).join('')}</div>
    <div class="filterRow">${['Tümü', 'Maison', 'Marina', 'Palace', 'Grand'].map((n, i) => btn('filter:class:' + (i - 1), n, i - 1 === filter ? 'on' : '')).join('')}</div>
    <div class="sortRow"><small>${tab === 2 ? 'Rakip devir payı %35' : tab === 1 ? 'Yönetmek için bir otel seç' : 'Satın al veya 28 gece kirala'}</small>${btn('filter:sort:' + ((sort + 1) % 3), ['Fiyat ↑', 'Kâr ↓', 'Oda ↓'][sort])}</div>
    <div class="shelfCards">${tab === 1 && filter === -1 ? card({ id: -1, name: 'Marea Bodrum', rooms: q.rooms, q: { ...q, profit: q.profit - q.branch } }) : ''}${cards.map(card).join('')}</div>
    ${!cards.length && !(tab === 1 && filter === -1) ? p('Bu seçimde otel yok. Diğer grupları inceleyebilirsin.') : ''}</div>`
  }
  function sitePanel(s, id, page) {
    const hotel = E.properties[id],
      q = E.branchQuote(s, id),
      b = E.branchState(s, id),
      region = id % 10
    const [title, experience, icon] = E.experiences[region],
      cost = E.packagePrice(s, id)
    const cover = `<div class="postcard cover">${facade(id)}<div class="cardName"><small>${E.styles[E.tier(id)].toLocaleUpperCase('tr')} · ${q.rooms} ODA</small><h2>${hotel.name}</h2></div></div>`
    const summary = tiles(
      tile('Doluluk', pct(q.occ)),
      tile('Gecelik', tl(q.rate)),
      tile('Günlük kâr', signed(q.profit), positive(q.profit)),
    )
    const controls = branchNav
      .slice(1, 6)
      .map(([key, ic, name]) => btn('open:' + key, I(ic, 18) + name + I('ChevronRight', 15), 'siteRow'))
      .join('')
    const sub = section(hotel.name, num(q.rating, 2) + ' / 10') + summary
    const back = action('open:site', 'Otel özetine dön', 'ArrowLeft', 'secondary')
    const { entry, rent, buyout } = S.leaseTerms(id)
    const opt = b.until
      ? box(
          line('Kiralık · ' + calendar(b.until) + ' son gece', tl(rent) + ' / gün') +
            p(
              'Kira bitmeden satın alırsan giriş bedeli fiyattan düşer. Aksi halde yatırımlarla birlikte sahibine döner.',
            ) +
            action('convert:' + id, 'Tapuyu al · ' + tl(buyout), 'KeyRound', 'primary', s.cash < buyout),
          'quest',
        )
      : ''
    const cashbook = box(
      line('Oda cirosu', tl(q.roomRevenue)) +
        line('Ek hizmetler', tl(q.extra)) +
        line(experience, tl(q.tours)) +
        line('Giderler', tl(-q.costs + q.rent)) +
        (q.rent ? line('Günlük kira', tl(-q.rent)) : '') +
        '<hr>' +
        line('Günlük net', signed(q.profit), positive(q.profit)),
    )
    if (page === 'property') {
      if (s.work?.id === id) return cover + action('design:' + id, 'Yenileme projesine dön', 'Construction')
      return (
        cover +
        summary +
        (!s.work && s.owners[id] == null
          ? action('design:' + id, 'Yenileyerek devral · Plan çiz', 'Construction', 'secondary')
          : '') +
        group([
          action('inspect:' + id, '3B ön izleme', 'Footprints', 'secondary'),
          action('open:chain', 'Pazara dön', 'ArrowLeft', 'secondary'),
        ]) +
        box(
          line('Satıcı', E.rivals[s.owners[id]] || 'Bağımsız işletme') +
            line('Devir bedeli', tl(cost)) +
            line('Kalan bütçe', tl(s.cash - cost), positive(s.cash - cost)) +
            action('buy:buy:' + id, 'Satın al ve otele geç', 'KeyRound', 'primary', cost > s.cash),
        ) +
        (s.owners[id] == null
          ? box(
              section('28 gece kirala') +
                line('Giriş bedeli', tl(entry)) +
                line('Günlük kira', tl(rent)) +
                line('Bugün kira sonrası', signed(q.profit - rent), positive(q.profit - rent)) +
                line(
                  '28 gece tahmini',
                  signed(
                    sum(Array.from({ length: 28 }, (_, i) => E.branchQuote(s, id, s.day + i).profit - rent)) -
                      entry,
                  ),
                ) +
                p(
                  'Tahmine giriş bedeli dâhil. Bu bedeli 28 gece içinde tapu fiyatından düşebilirsin. Satın almazsan yaptığın yatırımlar otelde kalır, giriş bedeli iade edilmez.',
                ) +
                action('lease:' + id, 'Kirala · ' + tl(entry), 'FileSignature', 'primary', s.cash < entry),
              'quest',
            )
          : '') +
        (cost > s.cash ? p('Bu tesisi devralmak için ' + tl(cost - s.cash) + ' daha gerekiyor.') : '') +
        section(title) +
        p(localDescriptions[region]) +
        section('Bugünkü tahmin') +
        cashbook
      )
    }
    if (page === 'site')
      return (
        cover +
        summary +
        opt +
        action('open:season', 'Sezon merkezi', 'Award', 'secondary') +
        action('walk:1', 'Lobiden tura başla', 'Footprints', 'secondary') +
        section('Şube yönetimi', num(q.rating, 2) + ' / 10') +
        controls +
        action('open:chain', 'Otellerim', 'Globe', 'secondary') +
        action('switch:-1', 'Marea Bodrum’a dön', 'ArrowLeft', 'secondary')
      )
    if (page === 'priceDesk')
      return (
        sub +
        box(
          line('Piyasa önerisi', tl(q.guide)) +
            line('Dolu oda', q.sold + ' / ' + q.rooms) +
            bar(q.occ * 100) +
            section('Gecelik fiyat') +
            `<div class="priceControl">${btn('manage:price:-1', I('Minus', 18), 'icon', 'aria-label="250 lira azalt"')}<h2>${tl(q.rate)}</h2>${btn('manage:price:1', I('Plus', 18), 'icon', 'aria-label="250 lira artır"')}</div>` +
            p(
              b.rate
                ? 'Bu şubede sabit fiyat kullanılıyor.'
                : 'Fiyat piyasa ve puanla birlikte güncelleniyor.',
            ) +
            action('manage:auto:0', 'Otomatik fiyat', 'RefreshCw', 'secondary', !b.rate),
        ) +
        section('Yedi günlük tahmin') +
        Array.from({ length: 7 }, (_, i) => {
          if (b.until < s.day + i) return ''
          const f = E.branchQuote(s, id, s.day + i)
          return line(calendar(s.day + i) + ' · ' + pct(f.occ), signed(f.profit), positive(f.profit))
        }).join('') +
        back
      )
    if (page === 'serviceDesk')
      return (
        sub +
        section('Hizmet standardı') +
        `<div class="options">${['Ekonomik', 'Klasik', 'İmza'].map((v, i) => btn('manage:service:' + i, v, b.service === i ? 'on' : '')).join('')}</div>` +
        p('Hizmet seviyesi maliyeti, talebi ve kapanışta misafir puanını etkiler.') +
        box(
          line('Bugünkü puan', num(q.rating, 2)) +
            line('Beklenen hizmet puanı', num(q.target, 2)) +
            bar(q.target * 10),
        ) +
        cashbook +
        back
      )
    if (page === 'local')
      return (
        cover +
        section(title) +
        p(localDescriptions[region]) +
        box(
          line('Günlük organizasyon', tl(200 * Math.round(q.rooms * 0.7))) +
            line('Katılımcı', q.guests + ' kişi') +
            line('Katılımcı başına', tl(820 + 30 * region)) +
            line('Beklenen ciro', tl(q.tours)) +
            action(
              'manage:experience:0',
              experience + (b.experience ? ' · Kapat' : ' · Aç'),
              icon,
              b.experience ? 'secondary' : 'primary',
            ),
        ) +
        summary +
        back
      )
    if (page === 'works')
      return (
        sub +
        opt +
        section('Kalıcı yatırımlar', cash(s.cash)) +
        E.branchProjects
          .map(([name, desc, ic], i) => {
            const level = b.projects[i],
              price = E.siteCost(s, id, i)
            return box(
              line(I(ic, 18) + ' ' + name, level + ' / 3') +
                bar((level * 100) / 3) +
                p(desc) +
                (level === 3
                  ? p('Tamamlandı')
                  : action(
                      'manage:project:' + i,
                      'Geliştir · ' + tl(price),
                      '',
                      'secondary',
                      price > s.cash,
                    )),
            )
          })
          .join('') +
        back
      )
    if (page === 'siteCash')
      return (
        sub +
        cashbook +
        opt +
        section('Yatırımın geri dönüşü') +
        box(
          line('Takip edilen gün', b.nights) +
            line('Toplam yatırım', tl(b.paid)) +
            line('Birikmiş kâr', signed(b.earned), positive(b.earned)) +
            (b.paid
              ? line('Karşılanan pay', pct(b.earned / b.paid)) + bar((100 * b.earned) / b.paid)
              : p('Mali takip bu sürümde başladı.')),
        ) +
        p('Net sonuç grup kasasına otomatik eklenir. Grup raporu tüm tesislerin toplamını gösterir.') +
        action('open:finance', 'Grup finansı', 'ChartColumn', 'secondary') +
        back
      )
  }
  return { gallery, sitePanel, hud, init, welcome }
}
