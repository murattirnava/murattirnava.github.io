// Twelve building zones. The two fixed landmarks vary with the parcel.
import * as E from './engine.js'
import { icon as I } from './icons.js'
import { money as tl, calendar } from './engine.js'
import { facade } from './collection.js'
export const parts = [
  ['Boş', 'Plus'],
  ['Süit', 'BedDouble'],
  ['Cabana', 'PalmTree'],
  ['Enerji', 'Sun'],
  ['Lobi', 'ConciergeBell'],
  ['Havuz', 'Waves'],
]
export const reserved = (s, id) => s.work?.id === id
export function plot(id) {
  const grid = Array(12).fill(0)
  grid[id % 4] = 4
  grid[4 + ((id * 3 + 1) % 4)] = 5
  return grid
}
export function design(id, grid) {
  const hotel = E.properties[id],
    projects = [0, 0, 0],
    good = [],
    lobby = grid.indexOf(4),
    pool = grid.indexOf(5)
  const near = (i, j) => Math.abs((i % 4) - (j % 4)) + Math.abs(Math.floor(i / 4) - Math.floor(j / 4)) === 1
  let size = 0
  grid.forEach((v, i) => {
    if (!v || v > 3) return
    size++
    const fit = v === 1 ? i >= 8 || near(i, lobby) : v === 2 ? near(i, pool) : i < 4
    if (fit && projects[v - 1] < 3) {
      projects[v - 1]++
      good.push(i)
    }
  })
  const days = 7 + size * 2 + E.tier(id) * 3
  const deposit = Math.round(hotel.price * 0.25),
    total = Math.round(hotel.price * (0.64 + 0.04 * size))
  return { projects, good, size, days, deposit, total, balance: total - deposit }
}
export function validGrid(id, grid) {
  return (
    E.properties[id] &&
    Array.isArray(grid) &&
    grid.length === 12 &&
    plot(id).every((v, i) => (v ? grid[i] === v : [0, 1, 2, 3].includes(grid[i])))
  )
}
export function validWork(s) {
  const w = s.work
  if (w === undefined) return true
  if (
    !w ||
    !Number.isInteger(w.id) ||
    !validGrid(w.id, w.grid) ||
    s.owners[w.id] != null ||
    s.owned.includes(w.id)
  )
    return false
  const d = design(w.id, w.grid)
  return (
    d.size >= 4 &&
    d.size <= 6 &&
    Number.isInteger(w.begin) &&
    w.begin >= 1 &&
    w.begin <= s.day &&
    w.due === w.begin + d.days
  )
}
export function build(s, id, grid) {
  if (s.work || s.over || s.owned.includes(id) || s.owners[id] != null || !validGrid(id, grid)) return false
  const d = design(id, grid)
  if (d.size < 4 || d.size > 6 || d.deposit > s.cash) return false
  s.work = { id, grid: [...grid], begin: s.day, due: s.day + d.days }
  E.book(s, E.properties[id].name + ' · yenileme avansı', -d.deposit)
  E.note(s, E.properties[id].name + ' kapandı. Yenileme ' + calendar(s.work.due) + ' tarihinde bitecek.')
  return true
}
export function handover(s) {
  if (!s.work || s.over || s.day < s.work.due) return false
  const { id, grid } = s.work,
    d = design(id, grid)
  if (s.cash < d.balance) return false
  E.book(s, E.properties[id].name + ' · teslim', -d.balance)
  s.portfolio ??= {}
  s.portfolio[id] = {
    ...E.branchState(s, id),
    projects: d.projects,
    open: s.day,
    paid: d.total,
    blueprint: grid,
  }
  s.owned.push(id)
  s.selected = id
  E.note(s, E.properties[id].name + ' yenilendi ve hizmete girdi.')
  delete s.work
  return true
}
export function abandon(s) {
  if (!s.work || s.over) return false
  E.note(s, E.properties[s.work.id].name + ' projesinden vazgeçildi. Avans iade edilmedi.')
  delete s.work
  return true
}
export function atelier({ btn, action, section, line, bar, box, p, signed }) {
  let id, grid, tool
  const init = (s, k) => {
    id = s.work?.id ?? k
    grid = s.work?.grid ?? plot(id)
    tool = 1
  }
  const paint = (s, i) => {
    if (s.work || grid[i] >= 4) return
    if (!grid[i] && design(id, grid).size >= 6)
      return 'En fazla 6 alan. Kaldırmak için seçili parçaya tekrar dokun.'
    grid[i] = grid[i] === tool ? 0 : tool
  }
  function render(s) {
    const d = design(id, grid),
      hotel = E.properties[id],
      w = s.work
    const b = { ...E.branchState(s, id), projects: d.projects }
    const estimate = E.branchQuote(
      { ...s, portfolio: { ...s.portfolio, [id]: b } },
      id,
      Math.max(w?.due || s.day + d.days, s.day),
    )
    const buttons = grid
      .map((v, i) =>
        btn(
          'plot:' + i,
          I(parts[v][1], 21) +
            '<span>' +
            (v ? parts[v][0] : String.fromCharCode(65 + Math.floor(i / 4)) + ((i % 4) + 1)) +
            '</span>',
          v > 3 ? 'fixed' : d.good.includes(i) ? 'fits' : v ? 'poor' : '',
          v > 3 || w ? 'disabled' : '',
        ),
      )
      .join('')
    const site =
      '<div class="blueprint"><small>KUZEY &nbsp; / &nbsp; ÇATI</small><div>' +
      buttons +
      '</div><small>GÜNEY &nbsp; / &nbsp; DENİZ</small></div>'
    const palette =
      '<div class="options">' +
      parts
        .slice(1, 4)
        .map(([name, icon], i) => btn('material:' + (i + 1), I(icon, 15) + name, tool === i + 1 ? 'on' : ''))
        .join('') +
      '</div>'
    const progress = w
      ? box(
          line(
            w.due > s.day ? 'Şantiye · ' + (w.due - s.day) + ' gün kaldı' : 'Teslim hazır',
            calendar(w.due),
          ) +
            bar(((s.day - w.begin) * 100) / d.days) +
            p('Avans ödendi. Teslim alana kadar kalan ödeme bekler ve tesis gelir üretmez.'),
        )
      : ''
    return (
      '<div class="spread"><div>' +
      section(hotel.name, d.size + ' / 6 alan') +
      (w ? progress : palette) +
      site +
      (w
        ? ''
        : p(
            'Parçayı seçip plana dokun. Aynı parçayla tekrar dokunursan kaldırırsın. Yeşil alanlar açılışta yatırım seviyesi kazandırır. Turuncu alanlar yalnızca maliyet getirir.',
          )) +
      line('Süit · deniz hattı veya lobi yanı', d.projects[0] + ' / 3') +
      line('Cabana · havuz yanı', d.projects[1] + ' / 3') +
      line('Enerji · kuzey hattı', d.projects[2] + ' / 3') +
      p('Komşulukta çapraz sayılmaz.') +
      '</div><div>' +
      '<div class="postcard cover">' +
      facade(id) +
      '<div class="cardName"><small>TESLİM HEDEFİ · ' +
      hotel.rooms +
      ' ODA</small><h2>' +
      hotel.name +
      '</h2></div></div>' +
      line('Doğrudan satın alma', tl(hotel.price)) +
      line('Proje maliyeti · ' + d.days + ' gün', tl(d.total), 'green') +
      line('İlk ödeme', tl(d.deposit)) +
      line('Teslimde kalan', tl(d.balance)) +
      line('Ortak kasa', tl(s.cash)) +
      line('Açılış günü tahmini kâr', signed(estimate.profit)) +
      (w
        ? action(
            'handover',
            'Teslim al · ' + tl(d.balance),
            'KeyRound',
            'primary',
            s.day < w.due || s.cash < d.balance,
          ) +
          action('open:season', 'Sezona dön', 'ArrowLeft', 'secondary') +
          action('open:cancelWork', 'Projeden vazgeç', 'X', 'secondary')
        : p(
            '4–6 alan yerleştir. Proje boyunca tesis kapalı kalır, rakipler alamaz. Tek seferde bir yenileme yapabilirsin. Vazgeçersen avans yanar.',
          ) +
          action(
            'construct',
            'Başlat · ' + tl(d.deposit),
            'Construction',
            'primary',
            d.size < 4 || s.cash < d.deposit,
          ) +
          action('property:' + id, 'Teklife dön', 'ArrowLeft', 'secondary')) +
      '</div></div>'
    )
  }
  return { init, paint, select: (i) => (tool = i), render, submit: (s) => build(s, id, grid) }
}
