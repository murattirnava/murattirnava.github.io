// The desk only handles extras for existing reservations. Room sales stay in quote().
export const rooms = [
  { no: 101, features: [0, 1], color: '#157e6a' },
  { no: 102, features: [1, 2], color: '#a44637' },
  { no: 203, features: [2, 3], color: '#12618f' },
  { no: 204, features: [3, 0], color: '#714b83' },
  { no: 501, features: [0, 1, 2, 3], color: '#98631e' },
]
export const labels = ['Sessiz', 'Bahçe', 'Balkon', 'Deniz']
export const treats = ['Erken kahvaltı', 'Geç çıkış', 'Transfer']
export const cast = [
  {
    name: 'İdil Ergin',
    role: 'Fotoğrafçı',
    room: 2,
    perk: 0,
    stories: [
      'İlk ışıkta koyu balkonumdan çekeceğim. Beşte bir şeyler yiyebilir miyim?',
      'Otelin fotoğraflarını yarın öğlene kadar seçeceğim. Odamı biraz daha tutabilir miyim?',
      'Objektiflerim çok ağır. Beni sabah havalimanına bırakır mısınız?',
    ],
    love: 'Balkondan çektiğim kare serginin afişi oldu.',
    project: 'Marea sergisi',
    pitch: 'Sergi için otelde dolu dolu bir akşam hayal ediyorum. Lobide yer ayıralım mı?',
    goal: 'Doluluk en az %80',
    link: 'rates',
    fee: 7500,
    pay: 37000,
    yes: 'Bütün baskılar satıldı. İlk kareyi resepsiyona bıraktım.',
    no: 'Salon çok boştu. Baskıları atölyeme geri götürdüm.',
  },
  {
    name: 'Orhan Kaptan',
    role: 'Yelken eğitmeni',
    room: 3,
    perk: 2,
    stories: [
      'Demirdeki teknemi göreyim ama motor sesi duymayayım. Limana bir araba lazım.',
      'İlk dersten önce gün doğmadan kahvaltı yapabilir miyim?',
      'Öğleden sonra tekneden gelip odamda duş almak isterim.',
    ],
    love: 'Hem teknem gözümün önündeydi hem de deliksiz uyudum.',
    project: 'Kaptanın sofrası',
    pitch: 'Yelken ekibi için şefin tadım menüsünü ayırırsanız yemeği buraya alalım.',
    goal: 'Şef menüsü açık',
    link: 'food',
    fee: 6000,
    pay: 32500,
    yes: 'Ekibin hepsi tarifleri istedi. Bir sonraki yarışta yine buradayız.',
    no: 'Şefin tadım menüsü yoktu. Ekiple marinada kaldık.',
  },
  {
    name: 'Leyla Suna',
    role: 'Piyanist',
    room: 0,
    perk: 1,
    stories: [
      'Provadan sonra sessizlik ve biraz yeşillik istiyorum. Yarın öğleden sonra çıkabilir miyim?',
      'Piyano notalarım iki valiz tuttu. Konser salonuna bir araç bulabilir miyiz?',
      'Sabah altıdaki prova için erkenden bir kahve ve tost rica etsem?',
    ],
    love: 'Bahçedeki kuşlar dışında tek ses yoktu. Ne güzel uyudum.',
    project: 'Piyano resitali',
    pitch: 'Küçük bir resital verelim. Konukların her biriyle özel olarak ilgilenmenizi istiyorum.',
    goal: 'Hizmet standardı İmza',
    link: 'team',
    fee: 9000,
    pay: 42000,
    yes: 'Son notada bütün salon ayağa kalktı. Alkışın yarısı ekibinize.',
    no: 'Konuklara söz verdiğim özel hizmeti bulamadım. Resitali erteledik.',
  },
  {
    name: 'Aras Eren',
    role: 'Mimar',
    room: 1,
    perk: 1,
    stories: [
      'Bahçeye bakan bir balkonda eskiz çizeceğim. Yarın çizimleri bitirene kadar odayı tutabilir miyim?',
      'Maketimi ofise taşımak için otelden bir araç ayarlar mısınız?',
      'Gün doğmadan sahaya gidiyorum. Öncesinde bir sandviç bulabilir miyim?',
    ],
    love: 'Balkondaki masada bahçenin bütün çizimini bitirdim.',
    project: 'Tasarım gezisi',
    pitch: 'Öğrencilerime bu binayı gezdireceğim. Tüm teknik detaylar kusursuz olsun.',
    goal: 'Tesis durumu en az %95',
    link: 'team',
    fee: 8000,
    pay: 47000,
    yes: 'Öğrenciler en çok avluyu sevdi. Eskizlerimizi size yolluyorum.',
    no: 'Bakım bekleyen alanlar vardı. Geziyi başka otele taşıdım.',
  },
  {
    name: 'Maya Kaya',
    role: 'Triatlet',
    room: 0,
    perk: 0,
    stories: [
      'Yarıştan önce bahçe tarafında sakin bir oda ve gün doğmadan kahvaltı yeter.',
      'Yarıştan dönünce öğleden sonra odada biraz dinlenebilir miyim?',
      'Bisikletimle başlangıç çizgisine kadar araç desteği verir misiniz?',
    ],
    love: 'O kadar sessizdi ki sabah bahçeye dinç çıktım.',
    project: 'Yüzme kampı',
    pitch: 'Havuzun açık, servis ekibinin en az altı kişi olduğu bir gün kampı buraya alabilirim.',
    goal: 'Havuz açık · mutfak ve servis en az 6 kişi',
    link: 'team',
    fee: 7000,
    pay: 34000,
    yes: 'Sporcular antrenmanla kahvaltı arasındaki servise bayıldı.',
    no: 'Havuz ve servis koşulları birlikte sağlanmadı. Kamp iptal oldu.',
  },
  {
    name: 'Doruk Alp',
    role: 'Gitarist',
    room: 2,
    perk: 2,
    stories: [
      'Balkonda denize karşı beste yaparım. Gitarımla sahneye gideceğim, araç var mı?',
      'Sabah beşte yola çıkacağım. Önce bir kahvaltı paketi alabilir miyim?',
      'Gece geç döneceğim. Odayı yarın öğleden sonra teslim etsem?',
    ],
    love: 'Dalgaların ritmini balkonda kaydettim. Yeni parçamın girişi oldu.',
    project: 'Akustik kayıt',
    pitch: 'Kaydı otelde yapacağız. Konuklara destek için dinlenmiş bir ekip ayarlayabilir misin?',
    goal: 'Personel morali en az %90',
    link: 'team',
    fee: 8000,
    pay: 39500,
    yes: 'Parça tek seferde kaydedildi. Ekibinin enerjisi müthişti.',
    no: 'Ekip çok yorgundu. Kaydı stüdyoya aldım.',
  },
]
const n = (v, max) => Number.isSafeInteger(v) && v >= 0 && v <= max
export const empty = () => ({
  day: 0,
  keys: 0,
  visits: cast.map(() => ({ times: 0, streak: 0 })),
  guests: [],
  history: [],
  net: 0,
})
export const gold = (s) => cast.filter((_, i) => s.night?.keys & (1 << i)).length
export const table = (s) => (s.night?.day === s.day ? s.night.guests : [])
export const lineup = (s) => {
  const wave = Math.floor((s.day - 1) / 2) % 10
  const ids = [
    [0, 1, 2, 3, 4, 5],
    [2, 5, 3, 0, 1, 4],
    [4, 1, 5, 2, 3, 0],
    [3, 0, 1, 5, 4, 2],
    [1, 4, 0, 3, 2, 5],
    [5, 2, 3, 4, 0, 1],
    [0, 2, 1, 4, 5, 3],
    [3, 4, 5, 1, 0, 2],
    [4, 3, 0, 1, 2, 5],
    [5, 1, 2, 3, 0, 4],
  ][wave]
  return ids.slice(s.day % 2 ? 0 : 3, s.day % 2 ? 3 : 6)
}
export function request(s, id) {
  const c = cast[id],
    v = s.night?.visits[id],
    times = v?.times || 0
  const mood = times % 3,
    perk = (c.perk + mood) % 3
  const intro = !times
    ? ''
    : v.score === 3
      ? 'Geçen sefer ' + rooms[v.room].no + ' çok güzeldi. '
      : v.score === 2
        ? 'Oda tercihim yine aynı. '
        : 'Geçen sefer anlaşamadık. '
  return { text: intro + c.stories[mood], perk, ideal: c.room, previous: v }
}
export function serve(s, id, room, treat, E) {
  if (
    s.over ||
    !n(id, 5) ||
    !n(room, 4) ||
    !n(treat, 2) ||
    !lineup(s).includes(id) ||
    (room === 4 && gold(s) < 3)
  )
    return
  const list = table(s)
  if (list.some((v) => v.id === id || v.room === room) || list.length >= E.quote(s).count) return
  const h = (s.night ??= empty()),
    v = h.visits[id],
    c = cast[id]
  const { ideal, perk } = request(s, id)
  const score =
    rooms[ideal].features.filter((f) => rooms[room].features.includes(f)).length + Number(treat === perk)
  const value =
    [-4000, -1200, 2600, 7200][score] + (score === 3 ? v.streak * 1100 : 0) + (room === 4 ? 3500 : 0)
  const event = { id, room, treat, score, value }
  h.day = s.day
  h.guests = [...list, event]
  h.net += value
  Object.assign(v, {
    times: v.times + 1,
    streak: score === 3 ? Math.min(v.streak + 1, 5) : 0,
    room,
    score,
    treat,
    last: s.day,
  })
  E.book(s, c.name + ' · gece servisi', value)
  s.rating = E.clamp(s.rating + [-0.045, -0.018, 0.005, 0.024][score], 4, 10)
  return event
}
export const offered = (s) => table(s).filter((v) => v.score === 3)
export function sign(s, id, E) {
  const h = s.night,
    c = cast[id]
  if (
    s.over ||
    !n(id, 5) ||
    !h ||
    h.job ||
    h.guests.length !== 3 ||
    !offered(s).some((x) => x.id === id) ||
    s.cash < c.fee
  )
    return false
  h.job = { id, due: s.day + 1 }
  h.net -= c.fee
  E.book(s, c.project + ' · hazırlık', -c.fee)
  E.note(s, c.project + ' · ' + E.calendar(h.job.due) + ' akşamına kadar · ' + c.goal)
  return true
}
export function ready(s, q, id) {
  return [
    q.occ >= 0.8,
    s.menu === 2,
    s.service === 2,
    s.condition >= 95,
    s.pool === 1 && s.staff[2] >= 6,
    s.morale >= 90,
  ][id]
}
export function forecast(s, q) {
  const job = s.night?.job
  return job && job.due === s.day && ready(s, q, job.id) ? cast[job.id].pay : 0
}
export function settle(s, q, E) {
  const h = s.night,
    j = h?.job
  if (!j || j.due !== s.day || s.over) return
  const c = cast[j.id],
    paid = forecast(s, q)
  const r = { id: j.id, day: s.day, paid, fresh: !!paid && !(h.keys & (1 << j.id)) }
  if (paid) {
    h.keys |= 1 << j.id
    h.net += paid
    E.book(s, c.project + ' · ödeme', paid)
  }
  h.history.unshift(r)
  h.history.length = Math.min(12, h.history.length)
  E.note(s, c.name + ' · ' + (paid ? c.yes : c.no))
  delete h.job
  return r
}
export function valid(s) {
  const h = s.night
  if (h === undefined) return true
  const visit = (v) =>
    v &&
    n(v.times, s.day) &&
    n(v.streak, Math.min(v.times, 5)) &&
    (!v.times || (n(v.room, 4) && n(v.score, 3) && n(v.treat, 2) && n(v.last, s.day)))
  if (
    !h ||
    !n(h.keys, 63) ||
    !n(h.day, s.day) ||
    !h.day ||
    !Number.isSafeInteger(h.net) ||
    Math.abs(h.net) > 1e13 ||
    !Array.isArray(h.visits) ||
    h.visits.length !== 6 ||
    !h.visits.every(visit) ||
    !Array.isArray(h.guests) ||
    !h.guests.length ||
    h.guests.length > 3 ||
    !h.guests.every(
      (v) =>
        v &&
        n(v.id, 5) &&
        lineup({ day: h.day }).includes(v.id) &&
        n(v.room, 4) &&
        n(v.score, 3) &&
        n(v.treat, 2) &&
        Number.isSafeInteger(v.value) &&
        Math.abs(v.value) < 20000 &&
        h.visits[v.id].last === h.day,
    ) ||
    ['id', 'room'].some((k) => new Set(h.guests.map((v) => v[k])).size !== h.guests.length) ||
    !Array.isArray(h.history) ||
    h.history.length > 12 ||
    !h.history.every(
      (v) =>
        v &&
        n(v.id, 5) &&
        n(v.day, s.day) &&
        [0, cast[v.id].pay].includes(v.paid) &&
        typeof v.fresh === 'boolean',
    )
  )
    return false
  if (h.job === undefined) return true
  if (!h.job || !n(h.job.id, 5) || ![s.day, s.day + 1].includes(h.job.due) || h.job.due > h.day + 1)
    return false
  if (
    h.job.due === h.day + 1 &&
    !(h.guests.length === 3 && h.guests.some((v) => v.id === h.job.id && v.score === 3))
  )
    return false
  return true
}
