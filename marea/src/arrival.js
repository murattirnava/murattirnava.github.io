import { visitor, attendant } from './staff.js'
import { center } from './floors.js'

export const length = 10.8
const ease = (x) => x * x * (3 - 2 * x)
const pi = Math.PI
// All shots are composed in floor coordinates, with the same guest and luggage across cuts.
export function direct(day, r, mode, t) {
  const { office, list } = day
  function shot(f, from, at, actors, label, fov = 64) {
    return { f, from, at, actors, label, fov }
  }
  if (mode === 'team' || mode === 'sale') {
    const x = mode === 'team' ? 8 : -8
    return shot(
      office,
      [x - 1.46, 1.84, -1.56],
      [x - 0.09, 1.53, -5.23],
      [],
      mode === 'team' ? 'Genel müdür' : 'Satış müdürü',
      52,
    )
  }
  if (mode === 'room' || mode === 'done') {
    const line = list
      .slice(r.events.length)
      .map(({ id }, i) => visitor(id, -0.43 - i * 0.8, -2.57 + i * 0.31, 0.53 + i * 0.18))
    return shot(office, [0.19, 1.79, 0.57], [-0.69, 1.39, -3.03], line, 'Resepsiyon', 63)
  }
  const { room, g } = r.events.at(-1),
    { f, index } = room,
    x = center(f, index)
  const guest = (x, z, yaw, moving = true, bag = true) => visitor(g.id, x, z, yaw, moving, bag)
  if (t < 2) {
    const u = t / 2
    return shot(
      office,
      [0.96 - u * 0.26, 1.52, 1.03 + u * 2.14],
      [-0.52, 1.26, -2.5 + u * 3.45],
      [guest(-0.52, -2.5 + u * 3.45, 0)],
      'Anahtar teslimi',
    )
  }
  const sign = index === 0 ? 1 : -1
  if (t < 4.3) {
    const u = (t - 2) / 2.3
    const a = x + sign * (4.82 - u * 3.75)
    return shot(
      f,
      [x - sign * 2.66, 1.4, 2.99],
      [a, 1.28, 1.77],
      [attendant(a, 1.76, (-sign * pi) / 2, true, true)],
      'Kat ekibi yolda',
      52,
    )
  }
  if (t < 5.8) {
    const v = (t - 4.3) / 1.5
    return shot(
      f,
      [x + 1.91, 1.7, -1.71],
      [x - 0.64, 1.18, -4.05],
      [attendant(x - 0.1, -3.65 - v * 0.91, -1.36, true, false)],
      'Oda hazırlanıyor',
      62,
    )
  }
  if (t < 8.55) {
    const u = (t - 5.8) / 2.75
    const a = x + sign * (4.9 - 4.9 * u)
    return shot(
      f,
      [x - 2.25 * sign, 1.65, 3.54],
      [a, 1.21, 1.33],
      [guest(a, 1.52, -sign * (pi / 2 + (pi / 2) * ease(Math.max(0, (u - 0.74) / 0.26))))],
      room.no + ' · Koridor',
      60,
    )
  }
  if (t < length) {
    const u = (t - 8.55) / (length - 8.55)
    return shot(
      f,
      [x + 0.36, 1.59, 3.66 - u * 3.04],
      [x, 1.34, 1.51 - u * 4.44],
      [guest(x, 1.51 - u * 4.44, pi)],
      room.no + ' · Odaya giriş',
      69,
    )
  }
  return shot(
    f,
    [x + 1.07, 1.7, -0.51],
    [x - 0.34, 1.32, -3.96],
    [guest(x + 0.11, -3.93, 0.37, false)],
    room.no + ' · Hoş geldiniz',
    61,
  )
}
