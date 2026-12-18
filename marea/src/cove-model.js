import {height} from './storeys.js'
import * as T from 'three'
import { guests } from './world.js'
import { rand } from './engine.js'
import { navigatorFor } from './navigation.js'
const pi = Math.PI,
  { sin, cos } = Math
export const at = (i, p) =>
  i === 9
    ? { x: p.pier === -1 ? 0 : (p.pier - 1) * 11, z: p.pier === -1 ? 0.04 : -10.8 }
    : { x: ((i % 3) - 1) * 11, z: 5 + 10 * Math.floor(i / 3) }
export function landing(i, p) {
  const point = at(i, p),
    v = p.cells[i]
  if (v === 4) point.z += 3.48
  else if (v === 7) point.z -= 2.25
  else if (v === 1) point.z -= 1.36
  else if (i !== 9) point.z += 1.32
  return {
    ...point,
    yaw: v === 7 ? pi * 0.74 : v === 1 ? pi : 0,
    pitch: v === 7 ? -0.29 : v === 4 ? -0.22 : -0.09,
  }
}
// Shared paths sit in the alleys left between every pair of buildable cells.
export function promenade(p, i, t) {
  if (i === 0) {
    const desk = at(p.cells.indexOf(1), p)
    return { x: desk.x - 0.58, z: desk.z + 2.02, yaw: pi, moving: false, height: 0.17 }
  }
  const lane = (i - 1) % 6,
    pier = lane === 5 && p.pier >= 0,
    vertical = lane === 0 || lane === 2 || pier
  const length = pier ? 11 : 27,
    half = length + 1.8
  const phase = (t * (0.93 + (i % 3) * 0.081) + i * 11.53) % (half * 2)
  const u = phase % half,
    forward = phase < half,
    step = forward ? Math.min(length, u) : Math.max(0, length - u)
  return {
    x: pier ? (p.pier - 1) * 11 : vertical ? (lane === 0 ? -5.5 : 5.5) : step - 13.5,
    z: pier ? step - 10 : vertical ? step + 1 : lane === 1 ? 0.28 : lane === 3 ? 10 : lane === 4 ? 20 : 29.72,
    yaw: (vertical ? 0 : pi / 2) + (forward ? 0 : pi) + pi * Math.max(0, (u - length) / 1.8),
    moving: u < length,
    height: 0.13,
  }
}
export function model(p, lot, atlas,remaining=0) {
  const group = new T.Group(),
    records = {},
    blocks = []
  const [white, wood, stone, trim, roof] = [
    [0xfff8ec, 0xac754c, 0xffeada, 0x195b8d, 0xf9efdb],
    [0xffe8be, 0x774730, 0xd9b791, 0x27564e, 0xc4734d],
    [0xf1dfbf, 0x6d4126, 0xdfcaa7, 0x405841, 0x946342],
  ][p.style]
  const fabric = [0x204569, 0xc25546, 0x52765d][p.fabric],
    cloth = [0xfff4db, 0xf1be82, 0x485b66][p.decor]
  const brass = 0xd2a159,
    cream = 0xfff8e8,
    night = 0xffde8f,
    iron = 0x30383a
  const tmp = new T.Object3D()
  let X = 0,
    Z = 0,
    seed = 91 + lot
  const r = () => rand(++seed, 181)
  function put(type, c, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    tmp.position.set(X + x, y, Z + z)
    tmp.rotation.set(rx, ry, rz)
    tmp.scale.set(w, h, d)
    tmp.updateMatrix()
    ;(records[type] ??= []).push([tmp.matrix.clone(), new T.Color(c)])
  }
  const box = (x, y, z, w, h, d, c, t = 'box', ry = 0) => put(t, c, x, y, z, w, h, d, 0, ry)
  const pole = (x, y, z, w, h, c) => put('pole', c, x, y, z, w, h, w)
  const orb = (x, y, z, w, h, d, c) => put('orb', c, x, y, z, w, h, d)
  const board = (x, y, z, w, h, d, c = white) => box(x, y, z, w, h, d, c, 'wood')
  const wall = (x, y, z, w, h, d) => box(x, y, z, w, h, d, stone, 'stone')
  const led = (x, y, z, w, h, d) => box(x, y, z, w, h, d, night, 'light')
  const stop = (x, z, w, d) =>
    blocks.push([X + x - w / 2 - 0.24, X + x + w / 2 + 0.24, Z + z - d / 2 - 0.24, Z + z + d / 2 + 0.24])
  const shade = (x, y, z, w, d) => put('shade', 0x29190e, x, y, z, w, d, 1, -pi / 2)
  const plant = (x, z, h = 1.15, y = 0.13) => {
    pole(x, y + 0.2 * h, z, 0.48 * h, 0.42 * h, 0xc06b42)
    pole(x, y + 0.408 * h, z, 0.53 * h, 0.092 * h, cream)
    for (let k = 0; k < 9; k++) {
      const a = k * 2.4,
        d = 0.14 * h
      put(
        'leaf',
        k % 2 ? 0x65802a : 0x386341,
        x + d * cos(a),
        y + h * (0.63 + r() * 0.17),
        z + d * sin(a),
        0.154 * h,
        (0.55 + r() * 0.4) * h,
        0.156 * h,
        0.5 * sin(a),
        0,
        -0.5 * cos(a),
      )
    }
  }
  function palm(x, z, h) {
    pole(x, h / 2, z, 0.238, h, 0x865435)
    shade(x, 0.142, z, 2, 2)
    for (let k = 0; k < 12; k++) {
      const a = k * 2.4,
        scale = h * (0.41 + r() * 0.25)
      put(
        'frond',
        [0x346735, 0x668330, 0x488048, 0x688c3f][k % 4],
        x,
        h - 0.12,
        z,
        scale,
        scale * (0.82 + r() * 0.63),
        scale,
        0,
        a,
        0,
      )
    }
  }
  function bushes(x, z, width, n = 7) {
    for (let k = 0; k < n; k++) {
      const u = x + (r() - 0.5) * width,
        v = z + (r() - 0.5) * 0.49,
        y = 0.42 + r() * 0.26
      put('rock', k % 2 ? 0x507335 : 0x284e37, u, y, v, 0.97, 1.02, 0.84)
      for (let j = 0; j < 3; j++)
        put(
          'rock',
          [0xf54385, 0xd7205d, 0xff95ac][j],
          u + 0.48 * r() - 0.22,
          y + 0.32 + r() * 0.18,
          v + 0.31 * r() - 0.1,
          0.34,
          0.29,
          0.31,
        )
    }
  }
  function lamp(x, y, z) {
    pole(x, y - 0.22, z, 0.037, 0.44, brass)
    put('lamp', night, x, y - 0.51, z, 0.4, 0.39, 0.4)
  }
  function chair(x, z, a, y = 0.13) {
    const u = sin(a),
      v = cos(a)
    box(x, y + 0.27, z, 0.56, 0.47, 0.56, wood, 'box', a)
    box(x, y + 0.51, z, 0.61, 0.11, 0.61, cloth, 'box', a)
    box(x + 0.257 * u, y + 0.81, z + 0.257 * v, 0.59, 0.54, 0.085, p.decor === 1 ? wood : fabric, 'box', a)
  }
  function umbrella(x, z, size) {
    pole(x, 1.37, z, 0.083, 2.5, wood)
    put('cone', cream, x, 2.49, z, size, 0.6, size)
    pole(x, 2.82, z, 0.102, 0.18, brass)
  }
  function chaise(x, z) {
    shade(x, 0.151, z, 1.8, 3)
    board(x, 0.315, z, 0.88, 0.22, 2.36, wood)
    box(x, 0.48, z, 0.84, 0.149, 2.27, cloth)
    put('box', cloth, x, 0.68, z + 0.81, 0.85, 0.155, 0.82, -0.5)
    box(x, 0.584, z - 0.61, 0.86, 0.074, 0.5, fabric)
  }
  // Build a little stretch of the Aegean coast, with beaches, white houses, a headland and boats.
  box(0, -0.396, 15, 35.6, 0.94, 32, 0xf5dbb1)
  box(0, 0.092, 15, 34.4, 0.065, 30.9, 0xead3ad)
  for (let i = -8; i <= 8; i++)
    for (let j = 0; j < 15; j++) box(i * 2, 0.118, 1 + j * 2, 1.99, 0.022, 1.99, i % 2 ? 0xf1dbba : 0xf9e4c4)
  for (const side of [-1, 1]) {
    for (let k = 0; k < 32; k++) {
      const a = k * 0.98
      put(
        'rock',
        k % 2 ? 0xd2a980 : 0xeee1bc,
        side * (17.91 + r()),
        -0.25,
        a,
        1 + r() * 1.8,
        1.3 + r() * 0.86,
        1 + r() * 1.8,
      )
    }
    for (let k = 0; k < 7; k++) {
      palm(side * 16.66, 0.51 + k * 4.84, 3.6 + r() * 3.1)
      bushes(side * 16.73, 1 + k * 4.69, 0.65, 3)
    }
    for (let k = 0; k < 8; k++) {
      const x = side * (55 + r() * 22),
        z = -5 + k * 7,
        peak = 6 + r() * 13
      put('rock', 0x667b48, x, -2, z, 29, peak, 24)
      for (let j = 0; j < 6; j++)
        put(
          'cone',
          0x255439,
          x + r() * 11 - 6,
          peak * 0.38,
          z + r() * 11 - 6,
          1.2 + r() * 1.7,
          3 + r() * 5,
          2.4,
        )
    }
  }
  for (let j = 0; j < 9; j++) palm(-15 + j * 3.8, 30.44, 4 + r() * 3)
  // A low headland of cypress and limewashed houses opposite the landing.
  for (let j = 0; j < 26; j++) {
    const x = -92 + j * 7.2 + r() * 3,
      z = 79 + r() * 21,
      y = 4 + r() * 12
    put('rock', j % 2 ? 0x687342 : 0x476447, x, 0, z, 28, y, 29)
    put('rock', 0xbba588, x, -1, z - 5, 32, 4.6, 26)
    for (let k = 0; k < 4; k++) {
      const tx = x + (k % 2 ? 1 : -1) * (4 + r() * 3),
        tz = z - 4 - r() * 5
      put('cone', k % 2 ? 0x314f44 : 0x34543d, tx, y * 0.3 + 1.2, tz, 1.6, 4 + r() * 4, 1.55)
    }
    if (j % 3 === 0) continue
    const top = y * 0.38 + 2
    box(x, top / 2, z - 8, 5.2, top, 4.1, cream)
    box(x + 0.65, top + 0.8, z - 8, 3.1, 1.6, 3.05, cream)
    box(x + 0.65, top + 1.67, z - 8, 3.45, 0.18, 3.31, 0xc08666)
    for (let k = -1; k <= 1; k++) {
      box(x + k * 1.45, top - 0.96, z - 10.08, 0.84, 1.26, 0.14, 0x335169)
      led(x + k * 1.45, top - 0.96, z - 10.17, 0.44, 0.98, 0.06)
    }
    box(x + 0.64, top + 0.8, z - 9.55, 1.34, 0.96, 0.18, 0x2c5b73)
  }
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 14 + 3 * r(),
      z = -33 - r() * 26
    orb(x, 0.29, z, 6.9, 1.4, 1.97, cream)
    pole(x, 4, z, 0.07, 8, iron)
    put('sail', i === 2 ? 0xf1c9a8 : cream, x, 0, z, 1, 1, 1)
  }
  if (p.pier >= 0) {
    X = (p.pier - 1) * 11
    for (let j = 0; j < 60; j++) {
      const z = -0.54 - j * 0.207
      board(0, 0.065, z, j < 43 ? 2.45 : 6.45, 0.13, 0.199, j % 2 ? 0xf1bf86 : cream)
      if (j % 8 === 0)
        for (const a of [-1, 1]) {
          const x = a * (j < 43 ? 1.12 : 3)
          pole(x, 0.235, z, 0.158, 1.65, wood)
          led(x, 1.09, z, 0.145, 0.19, 0.145)
        }
    }
    for (const a of [-1, 1]) {
      chaise(1.89 * a, -11)
      stop(1.89 * a, -11, 0.9, 2.35)
    }
    X = 0
  }
  function room(v,storeys) {
    // Access stays clear down the central aisle, including the front terrace.
    const H = 3.6
    shade(0, 0.143, 0, 12, 10.3)
    board(0, 0.151, 0, 8.68, 0.044, 7.84)
    wall(0, 1.9, 3.37, 8.43, 3.59, 0.22)
    stop(0, 3.37, 8.43, 0.22)
    for (const a of [-1, 1]) {
      box(a * 4.095, 1.92, 0.06, 0.219, 3.56, 6.68, white)
      stop(a * 4.095, 0.06, 0.24, 6.7)
      wall(a * 3.6, 1.93, -3.18, 1.17, 3.59, 0.27)
      stop(a * 3.6, -3.18, 1.17, 0.29)
      for (let k = 0; k < 5; k++) put('pole', cream, a * (2.96 - 0.084 * k), 1.9, -3.1, 0.135, 3.41, 0.17)
      box(a * 0.97, 1.92, -3.2, 0.087, 3.47, 0.13, trim)
      plant(a * 3.61, -3.7, 1.4)
      lamp(a * 2.61, 3.57, -2.51)
    }
    box(0, 3.66, 0, 8.81, 0.26, 7.36, white)
    for (let k = -4; k <= 4; k++) board(k * 0.972, 3.47, 0, 0.085, 0.14, 7.21, wood)
    if (v === 1) {
      wall(0, 0.74, 0.89, 4.54, 1.2, 1.05)
      board(0, 1.37, 0.89, 4.8, 0.113, 1.19)
      stop(0, 0.89, 4.74, 1.22)
      board(0, 1.9, 3.21, 6.38, 3.47, 0.16, wood)
      for (let k = -13; k <= 13; k++) box(k * 0.24, 1.9, 3.07, 0.035, 3.35, 0.06, brass)
      box(0, 2.32, 2.99, 3.91, 1.04, 0.106, trim)
      put('sign', 0xffffff, 0, 2.32, 2.916, 3.67, 0.84, 1, 0, pi)
      pole(-1.52, 1.48, 0.71, 0.3, 0.12, brass)
      orb(-1.52, 1.58, 0.71, 0.26, 0.21, 0.26, brass)
      box(1.12, 1.65, 0.93, 0.72, 0.43, 0.076, iron)
      for (const a of [-1, 1]) {
        plant(a * 3.24, 1.45, 2.39)
        chair(a * 3.32, -1.33, (a * pi) / 2)
        stop(a * 3.32, -1.33, 0.7, 0.74)
      }
    } else if (v === 6) {
      for (const a of [-1, 1]) {
        board(a * 2, 0.541, 0.15, 1.38, 0.76, 3.25, wood)
        box(a * 2, 0.994, 0.15, 1.42, 0.236, 3.15, cream)
        box(a * 2, 1.147, 1.18, 1.425, 0.068, 0.74, fabric)
        orb(a * 2, 1.17, -0.95, 1.11, 0.27, 0.56, cloth)
        stop(a * 2, 0.15, 1.46, 3.21)
        plant(a * 3.13, 2.5, 1.9)
        for (let k = 0; k < 12; k++) board(a * (0.45 + k * 0.24), 1.83, 3.01, 0.16, 3.36, 0.17)
      }
    } else {
      box(1.84, 1.32, 3.18, 3.82, 2.32, 0.17, trim)
      board(1.87, 0.49, 1.24, 2.42, 0.66, 3.43, wood)
      box(1.87, 0.956, 1.24, 2.47, 0.3, 3.44, cream)
      box(1.87, 1.136, 0.134, 2.48, 0.072, 0.86, fabric)
      for (const a of [-1, 1]) {
        orb(1.87 + 0.56 * a, 1.192, 2.44, 1.09, 0.356, 0.76, cloth)
        lamp(1.87 + a * 1.58, 3.44, 2.67)
      }
      stop(1.87, 1.24, 2.51, 3.49)
      put('rug', cream, 0, 0.18, 0.47, 5.9, 4.45, 1, -pi / 2)
      box(-3.21, 0.53, 0.65, 1.05, 0.67, 3.26, wood)
      box(-3.21, 0.94, 0.65, 1.087, 0.25, 3.16, cloth)
      box(-3.7, 1.25, 0.65, 0.24, 0.58, 3.28, fabric)
      for (const a of [-1, 1]) {
        orb(-3.4, 1.272, 0.65 + a * 0.91, 0.431, 0.617, 0.71, cream)
      }
      pole(-1.97, 0.46, 0.65, 0.26, 0.55, brass)
      pole(-1.97, 0.755, 0.65, 1.01, 0.097, wood)
      stop(-2.92, 0.65, 2.98, 3.36)
      put('art', cream, -3.957, 2.24, 0.61, 2.37, 1.26, 1, 0, pi / 2)
      plant(-3.12, -2.12, 1.77)
    }
    for(let level=1;level<storeys;level++){
      const dy=(level-1)*3.36
      box(0, dy + H + 1.67, 0.44, 8.4, 3.31, 6.12, white)
      box(0, dy+7, 0, 8.8, 0.29, 7.4, white)
      for (const a of [-1, 1]) {
        put('view', cream, 2.01 * a, dy+5.39, -2.635, 3.5, 2.75, 1, 0, pi)
        box(a * 3.98, dy+5.42, -2.96, 0.3, 3.35, 0.57, white)
        board(a * 2, dy+4.97, -3.51, 4.24, 0.103, 0.107, wood)
        for (let k = 0; k < 17; k++) box(a * (k + 0.5) * 0.246, dy+4.37, -3.51, 0.038, 1.16, 0.041, trim)
        plant(3.56 * a, -3.01, 1.13, dy+3.81)
      }
    }
    const y = 3.79+(storeys-1)*3.36
    if (p.style === 0) {
      for (const a of [-1, 1]) {
        wall(0, y + 0.16, a * 3.52, 8.68, 0.34, 0.16)
        wall(4.22 * a, y + 0.16, 0, 0.17, 0.34, 7.04)
      }
      board(0, y + 0.027, 0, 8.22, 0.048, 6.88)
      for (let k = -4; k <= 4; k++) board(k * 0.61, y + 0.321, 0.14, 0.29, 0.3, 6.1, wood)
    } else {
      for (let a of [-1, 1]) put('wood', roof, 0, y + 0.59, a * 1.94, 9.29, 0.21, 4.18, 0.336 * a)
      for (let j = -10; j <= 10; j++)
        for (let a of [-1, 1]) put('box', roof, j * 0.44, y + 0.7, a * 1.94, 0.064, 0.06, 4.16, 0.336 * a)
    }
    for (let j = -1; j <= 1; j++) led(j * 3.43, 3.57, -3.7, 1.19, 0.046, 0.044)
  }
  function terrace() {
    shade(0, 0.14, 0, 11, 10)
    board(0, 0.15, 0, 8.6, 0.042, 7.6)
    for (const a of [-1, 1])
      for (const b of [-1, 1]) {
        board(4 * a, 1.85, 3.43 * b, 0.223, 3.55, 0.223, wood)
        stop(4 * a, 3.43 * b, 0.22, 0.22)
        const x = a * 2.23,
          z = b * 1.84
        pole(x, 0.58, z, 0.254, 0.94, wood)
        pole(x, 1.04, z, 1.68, 0.124, cream)
        for (let k = 0; k < 4; k++) {
          const t = (k * pi) / 2
          chair(x + sin(t) * 1.13, z + cos(t) * 1.13, t)
          pole(x + sin(t) * 0.57, 1.13, z + cos(t) * 0.57, 0.318, 0.04, white)
        }
        pole(x, 1.29, z, 0.21, 0.391, brass)
        orb(x, 1.56, z, 0.51, 0.41, 0.51, 0xee6280)
        lamp(x, 3.5, z)
        stop(x, z, 2.8, 2.8)
      }
    for (const a of [-1, 1]) board(4 * a, 3.52, 0, 0.25, 0.324, 7.55, wood)
    for (let k = -8; k <= 8; k++) board(0, 3.72, k * 0.45, 8.71, 0.16, 0.22, wood)
    for (let a of [-1, 1]) {
      bushes(a * 3.24, -3.54, 1.33)
      bushes(a * 3.24, 3.54, 1.33)
    }
  }
  function pool() {
    board(0, 0.15, 0, 8.84, 0.04, 8.12)
    box(-0.89, 0.198, 0, 6.56, 0.096, 6.27, white)
    box(-0.89, 0.258, 0, 6.21, 0.056, 5.91, 0x028790)
    put('pool', 0xffffff, -0.89, 0.293, 0, 6.12, 5.82, 1, -pi / 2)
    stop(-0.89, 0, 6.29, 5.97)
    for (const a of [-1, 1]) {
      chaise(3.19, 1.73 * a)
      stop(3.19, 1.73 * a, 0.91, 2.42)
    }
    umbrella(3.64, 0, 2.62)
    for (let j = 0; j < 4; j++) box(-0.87, 0.305, -2.59 + j * 0.33, 2, 0.045, 0.29, 0x72eaea)
  }
  for (let k = 0; k < 9; k++) {
    const v = p.cells[k]
    ;({ x: X, z: Z } = at(k, p))
    if(remaining&&[1,2,3,5,6].includes(v)){
      // The last day includes finish work. Before that, show only the frame and slab.
      const h=3.62+(height(p,k)-1)*3.36
      if(remaining>=2){
        box(0,.23,0,8.5,.21,7.2,0xc9b9ac)
        for(const a of [-1,1])for(const d of [-1,1]){
          box(a*3.45,h*.5,d*2.76,.31,h,.31,0xbfb7ad)
          stop(a*3.45,d*2.76,.31,.31)
        }
        for(let j=1;j<height(p,k);j++)box(0,3.36*j,0,7.8,.19,6.5,0xd5cab8)
        if(remaining===2)box(0,h,0,7.82,.16,6.53,0xd5cab8)
      }
      for(const side of [-1,1]){
        for(let j=-2;j<=2;j++)pole(4.42*side,h*.52,j*1.77,.075,h*1.04,0xcb871a)
        for(let j=1;j<=Math.floor(h);j++)box(4.42*side,j,-.03,.1,.08,7.26,0xd69024)
      }
      if(remaining>1)continue
    }
    if ([1, 2, 3, 6].includes(v)) room(v,height(p,k))
    if (v === 4) pool()
    if (v === 5) terrace()
    if (v === 7) {
      for (let a of [-1, 1]) {
        bushes(a * 2.42, 0.91, 3.4, 12)
        palm(a * 2.85, -1, 5.16)
        chair(a * 1.53, -1.5, (a * pi) / 2)
        stop(a * 2.52, -0.1, 3.27, 3.28)
      }
    }
    if (!v) {
      box(0, 0.143, 0, 8.15, 0.027, 7.5, 0xe4ceaa)
      for (const a of [-1, 1]) for (const b of [-1, 1]) pole(a * 4, 0.383, b * 3.68, 0.091, 0.49, wood)
    }
    if (v) {
      bushes(-3.13, 3.99, 2.29, 4)
      plant(4.38, -3.67, 1.32)
    }
  }
  // Keep a common mesh per material so changing the layout doesn't multiply draw calls.
  function plane() {
    return new T.PlaneGeometry()
  }
  function frond() {
    const points = [],
      ix = []
    for (let j = 0; j <= 12; j++) {
      const d = j / 12,
        w = Math.sin(pi * d) ** 0.6 * 0.153
      for (const a of [-1, 0, 1]) points.push(a * w, 0.82 * d - 1.03 * d * d - 0.072 * Math.abs(a), d)
      if (j)
        for (let n = 0; n < 2; n++) {
          const u = (j - 1) * 3 + n
          ix.push(u, u + 3, u + 1, u + 3, u + 4, u + 1)
        }
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(points, 3))
    g.setIndex(ix)
    g.computeVertexNormals()
    return g
  }
  const poolM = new T.ShaderMaterial({
    uniforms: { time: { value: 0 } },
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader: `
 varying vec2 v;uniform float time;
 void main(){vec2 a=v*32.;float s=time*.73;float ca=sin(a.x+2.1*cos(.78*a.y+s)+s)+cos(a.y+1.8*sin(a.x+s*.5)-s);
 float grid=min(fract(v.x*21.),fract(v.y*19.));float edge=min(min(v.x,1.-v.x),min(v.y,1.-v.y));
 vec3 c=mix(vec3(.02,.72,.79),vec3(.005,.28,.43),smoothstep(.0,.23,edge));
 c+=.12*smoothstep(1.08,1.9,ca)+.35*pow(1.-abs(ca*.5),14.)+.12*(1.-smoothstep(.0,.054,grid));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
  })
  const canvasTexture = (width, height, fn) => {
    const c = document.createElement('canvas')
    c.width = width
    c.height = height
    fn(c.getContext('2d'))
    const tex = new T.CanvasTexture(c)
    tex.colorSpace = T.SRGBColorSpace
    return tex
  }
  const info = { wood: [1, 1], stone: [0, 1], view: [2, 2], rug: [0, 2], art: [1, 2] }
  const geo = {
    pole: () => new T.CylinderGeometry(0.5, 0.5, 1, 14),
    cone: () => new T.ConeGeometry(0.5, 1, 12),
    rock: () => new T.DodecahedronGeometry(0.5),
    orb: () => new T.SphereGeometry(0.5, 14, 9),
    leaf: () => new T.SphereGeometry(0.5, 5, 4),
    lamp: () => new T.SphereGeometry(0.5, 9, 6),
    shade: plane,
    view: plane,
    art: plane,
    sign: plane,
    rug: plane,
    pool: plane,
    frond,
    sail: () => {
      const g = new T.BufferGeometry()
      g.setAttribute(
        'position',
        new T.Float32BufferAttribute(
          [0, 7.91, 0, -3.01, 1, 0, 0, 1, 0, 0.1, 6.2, 0, 0.1, 1, 0, 2.28, 1, 0],
          3,
        ),
      )
      g.computeVertexNormals()
      return g
    },
  }
  for (const [type, items] of Object.entries(records)) {
    const g = geo[type] ? geo[type]() : new T.BoxGeometry()
    const opt = { side: ['frond', 'sail'].includes(type) ? T.DoubleSide : T.FrontSide }
    if (info[type]) {
      const uv = g.attributes.uv,
        [u, v] = info[type]
      for (let n = 0; n < uv.count; n++)
        uv.setXY(n, (0.016 + u + uv.getX(n) * 0.968) / 3, (0.016 + 2 - v + uv.getY(n) * 0.968) / 3)
      opt.map = atlas
    }
    if (type === 'shade') {
      opt.map = canvasTexture(64, 64, (x) => {
        const gradient = x.createRadialGradient(32, 32, 4, 32, 32, 32)
        gradient.addColorStop(0, '#ffffffab')
        gradient.addColorStop(1, '#ffffff00')
        x.fillStyle = gradient
        x.fillRect(0, 0, 64, 64)
      })
      opt.transparent = true
      opt.depthWrite = false
    }
    if (type === 'sign') {
      opt.map = canvasTexture(768, 180, (x) => {
        x.textAlign = 'center'
        x.fillStyle = '#ffe7a4'
        x.font = '106px Georgia'
        x.fillText('M A R E A', 384, 127)
      })
      opt.transparent = true
    }
    const basic = ['light', 'shade', 'lamp', 'sign', 'pool', 'sail', 'view', 'art'].includes(type)
    const mat =
      type === 'pool' ? poolM : basic ? new T.MeshBasicMaterial(opt) : new T.MeshLambertMaterial(opt)
    const m = new T.InstancedMesh(g, mat, items.length)
    items.forEach(([a, c], i) => {
      m.setMatrixAt(i, a)
      m.setColorAt(i, c)
    })
    m.castShadow = !basic
    m.receiveShadow = !basic
    group.add(m)
  }
  function clear(x, z) {
    if (z < -0.45) {
      if (p.pier < 0 || z < -12.47 || Math.abs(x - (p.pier - 1) * 11) > (z < -9.72 ? 2.94 : 0.86))
        return false
    } else if (z > 30.06 || Math.abs(x) > 16.36) return false
    return !blocks.some(([a, b, c, d]) => x >= a && x <= b && z >= c && z <= d)
  }
  const visible = (a, b) => {
    const n = Math.ceil(Math.hypot(a.x - b.x, a.z - b.z) / 0.11)
    for (let i = 1; i <= n; i++)
      if (!clear(a.x + ((b.x - a.x) * i) / n, a.z + ((b.z - a.z) * i) / n)) return false
    return true
  }
  let nav, people
  return {
    group,
    clear,
    path: (a, b) => (nav ??= navigatorFor(clear, visible))(a, b),
    animate(t, count, cam) {
      if (!count && !people) return
      people ??= guests(group, (i, time) => promenade(p, i, time))
      people(t, count, cam)
    },
    water(t) {
      poolM.uniforms.time.value = t
    },
    dispose() {
      group.traverse((o) => {
        if (o.isInstancedMesh) o.dispose()
        o.geometry?.dispose()
        if (o.material?.map && o.material.map !== atlas) o.material.map.dispose()
        o.material?.dispose()
      })
      poolM.dispose()
    },
  }
}
