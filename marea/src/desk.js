import * as E from './engine.js'
import * as S from './season.js'
import { spots } from './world.js'
import { icon as I } from './icons.js'
import { calendar as cal, money as tl, pct, number as num } from './engine.js'

export const titles = {
  franchise: 'İsim hakkı',
  season: 'Sezon',
  auction: 'Grup ihalesi',
  diary: 'Misafir defteri',
  league: 'Kıyı Ligi',
  academy: 'Marka yetenekleri',
  planner: 'Satış takvimi',
  press: 'Kıyı Postası',
}
const fmt = (n) => (n > 0 ? '+' + n : String(n))
const short = (d) => cal(d, { day: 'numeric', month: 'short' })
const badge = (k, v) => '<span><small>' + k + '</small><b>' + v + '</b></span>'
const spread = (l, r) => '<div class="spread"><div>' + l + '</div><div>' + r + '</div></div>'
export function desk(ui) {
  const { btn, action, section, line, box, bar, p, signed, positive, cash } = ui
  const route = (to, icon, name, detail, tag = '') =>
    btn(
      'open:' + to,
      I(icon, 20) +
        '<span><b>' +
        name +
        '</b><small>' +
        detail +
        '</small></span>' +
        (tag ? '<em>' + tag + '</em>' : '') +
        I('ChevronRight', 15),
      'route',
    )
  const back = action('open:season', 'Sezona dön', 'ArrowLeft', 'secondary')
  const strip = (icon, title, desc) =>
    '<div class="ribbon">' +
    I(icon, 21) +
    '<span><b>' +
    title +
    '</b><small>' +
    desc +
    '</small></span></div>'
  const options = (key, arr, active, fn = (v) => v) =>
    '<div class="options">' +
    arr.map((i) => btn(key + ':' + i, fn(i), i === active ? 'on' : '')).join('') +
    '</div>'
  let delta = 0,
    av = 30,
    offset = 0
  function reset(id) {
    if (id === 'auction') {
      delta = 0
      av = 30
    }
    if (id === 'planner') offset = 0
  }
  function select(a, i) {
    if (a === 'net') delta = i
    if (a === 'deposit') av = i
    if (a === 'date') offset = i
  }
  function submit(s) {
    return S.bid(s, delta, av)
  }
  function plan(s, i) {
    return S.schedule(s, s.day + offset, i)
  }
  function render(id, s, q, loc) {
    const r = S.start(s),
      h = S.story(s),
      a = S.tender(s, delta, av),
      table = S.board(s),
      rank = table.findIndex((v) => v.i === 4) + 1
    const at = loc === h.spot && E.current(s) === -1
    const leases = s.owned.filter((i) => s.portfolio?.[i]?.until)
    const week = S.week(s),
      date = cal(s.day, { day: 'numeric', month: 'long', weekday: 'long' })
    const league = S.leagues[r.league] + ' Ligi'
    const guest = route(
      'diary',
      'BookOpen',
      h.title,
      h.name + ' · ' + (h.stage + 1) + '. gün',
      h.done ? 'Yanıtlandı' : 'Yeni',
    )
    const auction = route(
      'auction',
      'Handshake',
      a.title,
      a.agent + ' · ' + a.q + ' oda × ' + a.n + ' gece',
      a.result ? (a.result.won ? 'Sende' : 'Kapandı') : a.days + ' gün',
    )
    const skills = route('academy', 'Gem', 'Marka yetenekleri', 'Kalıcı avantajlar', r.stars + ' ★')
    const ladder = route(
      'league',
      'Award',
      league,
      S.themes[week] + ' · ' + S.score(s, q) + ' puan tahmini',
      S.lap(s) === 1 ? 'Başladı' : rank + '. sıra',
    )
    const headline =
      r.history[0] && S.lap(s) === 1
        ? 'Marea ligi ' + r.history[0].rank + '. bitirdi'
        : q.m.fest
          ? q.m.fest + ' başlıyor'
          : s.notes.find(([d, t]) => d >= s.day - 1 && /satın aldı|kazandı|kiralandı|döndü/.test(t))?.[1] ||
            (q.occ > 0.9
              ? 'Bodrum’da boş oda bulmak zor'
              : q.m.rain
                ? 'Yağmurla gözler spaya çevrildi'
                : q.m.weekend
                  ? 'Hafta sonu kıyıya akın var'
                  : 'Marinada sabah hareketliliği')
    const expiries = leases
      .map((i) =>
        route(
          'lease' + i,
          'KeyRound',
          E.properties[i].name,
          'Satın alma opsiyonu · ' + short(s.portfolio[i].until),
          s.portfolio[i].until - s.day + 1 + ' gün',
        ).replace('open:lease', 'switch:'),
      )
      .join('')
    if (id === 'season') {
      const hero = btn(
        'open:league',
        '<small>' +
          I('Award', 15) +
          ' ' +
          league.toLocaleUpperCase('tr') +
          ' &nbsp; / &nbsp; SEZON ' +
          S.period(s) +
          '</small><h2>' +
          S.themes[week] +
          '</h2><div class="stripe">' +
          [0, 1, 2, 3]
            .map((i) => '<i style="--v:' + E.clamp(((S.lap(s) - 7 * i) * 100) / 7, 0, 100) + '%"></i>')
            .join('') +
          '</div><div class="counters">' +
          badge('Sezon günü', S.lap(s) + ' / 28') +
          badge('Sıralama', S.lap(s) > 1 ? rank + ' / 5' : '—') +
          badge('Yıldız', r.stars + ' ★') +
          '</div>',
        'coverstory week' + week,
      )
      return spread(
        hero +
          section('Bugünün ajandası', short(s.day)) +
          (s.work
            ? action(
                'design:' + s.work.id,
                E.properties[s.work.id].name +
                  ' · ' +
                  (s.day >= s.work.due ? 'Teslim hazır' : 'Şantiye ' + short(s.work.due)),
                'Construction',
                'secondary',
              )
            : '') +
          guest +
          auction +
          route(
            'planner',
            'CalendarDays',
            '14 günlük satış planı',
            Object.keys(r.plan).length + ' özel tarife · ' + s.contracts.length + ' kontrat',
          ) +
          route('home', 'LayoutGrid', 'Otel özeti', 'Marea Bodrum · ' + pct(q.occ) + ' dolu'),
        section('Kıyı Postası', date) +
          btn(
            'open:press',
            '<h2>' + headline + '</h2><small>Gazeteyi oku ' + I('ArrowRight', 15) + '</small>',
            'edition',
          ) +
          section('Yönetim kurulu') +
          ladder +
          skills +
          route(
            'franchise',
            'Globe',
            'Yurt dışına açıl',
            'İsim hakkı sözleşmeleri',
            Object.keys(r.licenses || {}).length + ' / 3',
          ) +
          route(
            'chain',
            'Building2',
            'Yeni tesis',
            'Kirala, satın al veya yenile',
            s.owned.length + 1 + ' otel',
          ) +
          expiries +
          p(
            'Lig, ihale ve tarifeler Bodrum’a ait. Şubeler ortak kasaya çalışır. Saat bu ekran açıkken durur.',
          ),
      )
    }
    if (id === 'league') {
      const goal = [250000, 130000, 65000].map((x) => tl(x * (1 + r.league)))
      return spread(
        strip(
          'Award',
          league + ' · ' + S.period(s) + '. sezon',
          S.lap(s) + '. gün / 28 · ' + (29 - S.lap(s)) + ' kapanış kaldı',
        ) +
          table
            .map(
              ({ name, i, points }, k) =>
                '<div class="race ' +
                (i === 4 ? 'mine' : '') +
                '">' +
                line(k + 1 + '. ' + name, points + ' puan') +
                bar((100 * points) / Math.max(1, table[0].points)) +
                '</div>',
            )
            .join('') +
          box(
            line('Bugünkü tahmin', S.score(s, q) + ' / 100', 'green') +
              line('Doluluk', pct(q.occ)) +
              line('RevPAR / hedef', tl(q.revpar) + ' / ' + tl(5900 * q.m.index)) +
              line('Hizmet', num(q.satisfaction, 2) + ' / 10') +
              action('open:planner', 'Tarifeni düzenle', 'CalendarDays', 'secondary'),
          ),
        section('Haftalık ağırlıklar') +
          p(
            'Sırasıyla doluluk, oda başına gelir ve hizmetten alabileceğin puanlar. Hizmet 6 puandan sonra, gelir ise piyasa hedefiyle orantılı puan getirir.',
          ) +
          S.themes
            .map((t, i) => line(i + 1 + '. ' + t, S.weights[i].join(' · '), i === week ? 'green' : ''))
            .join('') +
          section('Kürsü ödülleri') +
          goal.map((g, i) => line(i + 1 + '. sıra', g + ' ve ' + (4 - i) + ' ★')).join('') +
          p(
            'İlk iki takım yükselir, sonuncu düşer. Son iki takım 1 yıldız alır. Eşitlikte öncelik sende. Ligler sırasıyla ' +
              S.leagues.join(', ') +
              '.',
          ) +
          (r.history.length
            ? section('Şeref defteri') +
              r.history
                .map((x) =>
                  line(
                    x.season + '. sezon · ' + S.leagues[x.league],
                    x.rank + '. sıra · ' + x.points + ' puan',
                  ),
                )
                .join('')
            : '') +
          skills +
          back,
      )
    }
    if (id === 'franchise') {
      const count = S.owned(s).length,
        rep = S.reputation(s)
      return spread(
        strip(
          'Globe',
          'Marea International',
          league + ' · ' + count + ' tapulu şube · ' + num(rep, 2) + ' ortalama puan',
        ) +
          p(
            'Bağımsız işletmelere 28 günlüğüne Marea ismini ver. Bu otelleri ortakların işletir. Sen yalnızca kurulum bedelini öder, denetimden geçersen haftalık isim hakkını alırsın.',
          ) +
          box(
            section('Marka denetimi') +
              p(
                'Her hafta en az beş kapanışta ortalama puan hedefini tuttur. Aksi halde o haftanın ödemesini kaybedersin ve Bodrum puanın 0,12 düşer. Kiralık oteller hesaba girmez. Lig şartı yalnızca imzada aranır.',
              ) +
              line('Marea Bodrum', num(s.rating, 2)) +
              S.owned(s)
                .map((i) => line(E.properties[i].name, num(E.branchState(s, i).rating, 2)))
                .join(''),
          ) +
          action('open:chain', 'Zinciri yönet', 'Building2', 'secondary'),
        S.flags
          .map(([city, name, type, n, goal, l, fee, daily], i) => {
            const deal = r.licenses?.[i],
              days = deal ? s.day - deal.begin : 0
            return box(
              '<small>' +
                city.toLocaleUpperCase('tr') +
                ' · ' +
                type.toLocaleUpperCase('tr') +
                '</small><h2>' +
                name +
                '</h2>' +
                line('Haftalık isim hakkı', tl(7 * daily), 'green') +
                line('Ortalama puan hedefi', num(goal), rep >= goal ? 'green' : 'bad') +
                (deal
                  ? line('Denetime kalan', 7 - (days % 7) + ' gün') +
                    line('Başarılı gün', deal.ok + ' / 5') +
                    bar(deal.ok * 20) +
                    line('Sözleşme bitişi', cal(deal.begin + 27))
                  : line('Tapulu şube', n + ' ve üzeri', count >= n ? 'green' : 'bad') +
                    line('Asgari lig', S.leagues[l], r.league >= l ? 'green' : 'bad') +
                    action(
                      'license:' + i,
                      'İmzala · ' + tl(fee),
                      'FileSignature',
                      'primary',
                      !S.eligible(s, i) || s.cash < fee,
                    )),
            )
          })
          .join('') + back,
      )
    }
    if (id === 'academy')
      return (
        strip(
          'Gem',
          'Kullanılabilir yıldız · ' + r.stars,
          'Lig finallerinden, grup ve misafir hedeflerinden kazan.',
        ) +
        '<div class="skillgrid">' +
        S.talents
          .map(([name, detail, icon], i) => {
            const v = r.skills[i]
            return box(
              line(I(icon) + name, v + ' / 3') +
                bar((v * 100) / 3) +
                p(detail) +
                action(
                  'learn:' + i,
                  v === 3 ? 'Tamamlandı' : 'Geliştir · ' + (1 + v) + ' ★',
                  '',
                  'primary',
                  v === 3 || r.stars <= v,
                ),
            )
          })
          .join('') +
        '</div>' +
        back
      )
    if (id === 'diary') {
      const total = S.affinity(s)
      const site = spots[h.spot].title
      const v = r.guest[h.stage]
      const intro =
        '<div class="letter"><small>MAREA &nbsp; / &nbsp; MİSAFİR NOTU &nbsp; · &nbsp; ' +
        (h.stage + 1) +
        ' / 3</small><h2>' +
        h.title +
        '</h2><p>“' +
        h.text +
        '”</p><b>' +
        h.name +
        '</b></div>'
      return spread(
        intro +
          line('Yakınlık · hedef 5', total + ' / 9') +
          bar((total * 100) / 5) +
          (h.done
            ? strip(
                'Check',
                h.choices[v % 2][0],
                h.stage === 2 ? 'Sonuç gece denetiminde.' : 'Hikâye yarın devam edecek.',
              )
            : at
              ? strip('MapPin', site + ' · Yüz yüze', 'Her iki seçenek de +1 ek yakınlık kazandırır.')
              : action('visit', '3B buluşma · ' + site, 'Footprints', 'secondary')) +
          (h.done
            ? ''
            : h.choices
                .map(([label, val, pts], i) =>
                  btn(
                    'answer:' + i,
                    '<b>' +
                      label +
                      '</b><span>' +
                      signed(val) +
                      ' &nbsp; · &nbsp; ' +
                      fmt(pts + (at ? 1 : 0)) +
                      ' yakınlık</span>',
                    'choice',
                    val < 0 && s.cash + val < 0 ? 'disabled' : '',
                  ),
                )
                .join('')),
        section('Üç günlük hikâye') +
          p(
            'Üçüncü gece en az 5 yakınlık kazan. Başarı sana 42.000 ₺, 1 yıldız, +0,12 puan ve kalıcı 1 puan doğrudan satış payı getirir. Katıldığın hikâyeyi yarım bırakırsan veya hedefi kaçırırsan puanın 0,06 düşer.',
          ) +
          box(
            line('Başarılı konaklama', r.loyal) +
              line('Doğrudan satış bonusu', '+' + Math.min(r.loyal, 12) + ' / 12 puan'),
          ) +
          (r.results.length
            ? section('Hatıralar') +
              r.results
                .slice(0, 8)
                .map((x) =>
                  line(
                    short(x.day) + ' · ' + S.guests[x.id][1],
                    x.total + ' / 9',
                    x.total >= 5 ? 'green' : 'bad',
                  ),
                )
                .join('')
            : '') +
          (loc >= 0 ? action('dismiss', 'Tura dön', 'Footprints', 'secondary') : back),
      )
    }
    if (id === 'auction') {
      const b = a.result
      const qs = Array.from({ length: a.n }, (_, i) => E.quote(s, a.start + i))
      const test = { ...s, contracts: [...s.contracts, { ...a, left: a.n }] }
      const diff =
        a.available < a.q ? 0 : E.sum(qs.map((old, i) => E.quote(test, a.start + i).profit - old.profit))
      const offers =
        strip('Handshake', a.title, a.agent + ' · ' + short(a.start) + ' – ' + short(a.start + a.n - 1)) +
        line('Oda × gece', a.q + ' × ' + a.n) +
        line('Çıkış gecesi hizmet hedefi', num(a.minRating) + ' / 10') +
        line('Acente güveni', a.trust + ' / 10')
      return spread(
        offers +
          (b
            ? box(
                '<h2>' +
                  (b.won ? 'İhale senin!' : E.rivals[b.rival] + ' kazandı') +
                  '</h2>' +
                  line('Teklifin', tl(b.net)) +
                  line(E.rivals[b.rival], tl(b.competitor)) +
                  p('Yeni ihale ' + short(s.day + a.days) + ' tarihinde açılır.') +
                  action('open:planner', 'Takvimde gör', 'CalendarDays'),
              )
            : box(
                line('Net oda fiyatı', tl(a.net), 'green') +
                  options('net', [-15, -10, -5, 0, 5, 10, 15], delta, fmt) +
                  line('Peşin avans', tl(a.advance)) +
                  options('deposit', [0, 30, 60], av, (i) => '%' + i) +
                  line('Toplam garanti', tl(a.amount)) +
                  line('Tahmini kâr farkı', a.available < a.q ? '—' : signed(diff), positive(diff)) +
                  action(
                    'bid',
                    a.available < a.q ? 'Kontenjan yetmiyor' : 'Teklif ver · ' + a.days + ' gün kaldı',
                    'FileSignature',
                    'primary',
                    a.available < a.q,
                  ) +
                  '<small>Tek teklif hakkın var. Kazanırsan kontrat bağlayıcı.</small>',
                'quest',
              )),
        section('Kapalı zarf', E.rivals[a.rival]) +
          p(
            'Rakibin net fiyatı ' +
              tl(a.anchor) +
              ' civarında (±%9). Üstteki yüzdeler bu tutarı değiştirir. Düşük fiyat, düşük avans, yüksek puan ve güven avantaj sağlar. Kâr farkı bireysel satış kaybını içerir.',
          ) +
          p(
            'Avans her gece mahsup edilir. Son gece hizmet hedefine ulaşırsan 1 yıldız ve 2 güven kazanırsın. Aksi halde toplam bedelin %12’si kesilir ve 2 güven kaybedersin.',
          ) +
          section('Acente ilişkileri', r.wins + ' ihale aldın') +
          E.agencies.map((x, i) => line(x, r.trust[i] + ' / 10', i === a.k ? 'green' : '')).join('') +
          p(
            'Normal kontratı tamamlamak da 1 güven kazandırır. Her güven puanı fiyat toleransını %1,2 artırır.',
          ) +
          (r.bids.length
            ? section('İhale geçmişi') +
              r.bids
                .slice(0, 5)
                .map((x) =>
                  line(
                    short(x.day) + ' · ' + x.title,
                    x.won ? 'Marea' : E.rivals[x.rival],
                    x.won ? 'green' : '',
                  ),
                )
                .join('')
            : '') +
          back,
      )
    }
    if (id === 'planner') {
      const day = s.day + offset,
        shift = S.shift(s, day),
        f = E.quote(s, day)
      const grid = Array.from({ length: 14 }, (_, i) => {
        const d = s.day + i,
          v = E.quote(s, d)
        return btn(
          'date:' + i,
          '<small>' +
            cal(d, { weekday: 'short' }) +
            '</small><b>' +
            E.date(d).getUTCDate() +
            '</b><span>' +
            pct(v.occ) +
            '</span><i>' +
            (S.shift(s, d) ? fmt(S.shift(s, d)) : '') +
            (v.guaranteed ? ' •' : '') +
            '</i>',
          (i === offset ? 'picked ' : '') + (v.m.fest ? 'festival' : ''),
        )
      }).join('')
      const curves = [-20, -10, 0, 10, 20, 30]
        .map((n) => {
          const copy = { ...s, season: { ...r, plan: { ...r.plan, [day]: n } } },
            z = E.quote(copy, day)
          return btn(
            'schedule:' + n,
            '<b>' +
              (n ? fmt(n) + '%' : 'Baz') +
              '</b><span>' +
              pct(z.occ) +
              '</span><span>' +
              cash(z.profit - z.branch) +
              '</span><b>' +
              S.score({ ...copy, day }, z) +
              '</b>',
            n === shift ? 'picked' : '',
          )
        })
        .join('')
      return spread(
        section('Bodrum · 14 gece', short(s.day) + ' – ' + short(s.day + 13)) +
          '<div class="fortnight">' +
          grid +
          '</div>' +
          p('Alt satırdaki sayı fiyat değişimi (%), nokta garantili oda, altın tarih etkinlik demek.') +
          strip(
            f.m.rain ? 'CloudRain' : 'Sun',
            cal(day) + ' · ' + f.m.temperature + '°',
            f.m.fest || (f.m.weekend ? 'Hafta sonu' : 'Hafta içi'),
          ) +
          line('Dolu / garantili', f.count + ' oda / ' + f.guaranteed + ' oda') +
          line('Bahçe Deluxe', tl(f.rates[0])) +
          line('Hizmet tahmini', num(f.satisfaction, 2)) +
          s.contracts
            .filter((c) => E.active(s, c, day))
            .map((c) =>
              line(c.agent + ' · ' + c.q + ' oda', c.minRating ? 'Hedef ' + num(c.minRating) : tl(c.net)),
            )
            .join(''),
        section('Tek gecelik tarife', short(day)) +
          '<div class="curve"><div><b>Fiyat</b><b>Dolu</b><b>Otel kârı</b><b>Puan</b></div>' +
          curves +
          '</div>' +
          p(
            'Seçtiğin satır anında kaydolur. Değişim o günün üç bireysel oda fiyatına uygulanır. Baz seçeneği kaldırır. Tahminler mevcut ekip ve tesis koşullarına göredir.',
          ) +
          action('open:rates', 'Baz fiyatlar', 'TrendingUp', 'secondary') +
          auction +
          back,
      )
    }
    if (id === 'press') {
      const last = s.history.at(-1)
      return (
        '<div class="paper"><small>YALIKAVAK &nbsp; / &nbsp; SAYI ' +
        s.day +
        ' &nbsp; / &nbsp; ' +
        date +
        '</small><h2>Kıyı Postası</h2><div></div><h3>' +
        headline +
        '</h3><p>' +
        (last
          ? 'Marea dünü ' + pct(last.occ) + ' doluluk ve ' + tl(last.profit) + ' faaliyet sonucuyla kapattı. '
          : 'Marea, 36 odalı oteliyle kapılarını açtı. ') +
        (S.lap(s) > 1
          ? table[0].name + ' ligde ' + table[0].points + ' puanla lider. '
          : 'Bugün ligde yeni sezon başlıyor. ') +
        ' Bahçe odalarında en düşük rakip fiyatı ' +
        tl(Math.min(...q.m.competitors)) +
        '.</p></div>' +
        guest +
        auction +
        expiries +
        section('Son gelişmeler') +
        s.notes
          .slice(0, 12)
          .map(([d, t]) => line(t, short(d)))
          .join('') +
        back
      )
    }
  }
  return { reset, render, select, submit, plan }
}
