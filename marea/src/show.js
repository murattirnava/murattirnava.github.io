import { pier } from './pier.js'
import * as G from './galas.js'
import * as E from './engine.js'
import { icon as I } from './icons.js'

// Schedule ahead so the music keeps time even on slower phones.
function ensemble(style, id) {
  const ctx = new AudioContext()
  const master = ctx.createGain()
  master.gain.value = 0.22
  master.connect(ctx.destination)
  const beat = [0.38, 0.32, 0.245][style]
  let next = 0.04 + ctx.currentTime,
    n = 0
  function note(key, start, duration, volume, type = 'sine') {
    const v = ctx.createOscillator(),
      env = ctx.createGain()
    v.frequency.value = 440 * 2 ** ((key + id * 2 - 69) / 12)
    v.type = type
    v.connect(env)
    env.connect(master)
    env.gain.setValueAtTime(0, start)
    env.gain.linearRampToValueAtTime(volume, start + (style === 1 ? 0.009 : 0.046))
    env.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    v.start(start)
    v.stop(start + duration + 0.01)
  }
  function fill() {
    next = Math.max(next, ctx.currentTime)
    while (next < ctx.currentTime + 0.42) {
      const j = n % 8,
        bar = Math.floor(n / 8) % 4
      const chord = [
        [50, 54, 57, 61, 64],
        [47, 50, 54, 57, 61],
        [43, 47, 50, 54, 57],
        [45, 49, 52, 55, 59],
      ][bar]
      const t = next + (j % 2 && style === 2 ? 0.07 : 0)
      if (j % 4 === 0) note(chord[0] - 12, t, beat * 4, 0.45)
      if (style === 1) note(chord[[0, 2, 1, 3, 2, 4, 3, 2][j]], t, 1.4, 0.21, 'triangle')
      else if (style === 0 ? j === 0 : [1, 4, 7].includes(j))
        chord.slice(1).forEach((k) => note(k, t, style === 0 ? 3.1 : 0.56, 0.125))
      const melody = [
        [2, -1, 3, 4, -1, 3, 2, -1],
        [3, -1, 2, -1, 1, -1, -1, -1],
        [1, 2, -1, 3, -1, 4, -1, 2],
        [3, -1, 2, -1, 1, -1, 0, -1],
      ][bar][j]
      if (melody >= 0) note(chord[melody] + 12, t, beat * 3, 0.22, style === 2 ? 'triangle' : 'sine')
      n++
      next += beat
    }
  }
  ctx.resume()
  fill()
  const timer = setInterval(fill, 125)
  return {
    pause: () => ctx.suspend(),
    resume: () => ctx.resume(),
    stop() {
      clearInterval(timer)
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.02)
      setTimeout(() => ctx.close(), 130)
    },
  }
}
export function playGala(s, opts, replay) {
  const b = replay || G.pending(s),
    id = replay ? replay.id : G.record(s).count % 4,
    c = G.program[id]
  const el = document.createElement('section'),
    app = document.getElementById('app')
  const ctrl = new AbortController(),
    on = (o, k, f) => o.addEventListener(k, f, { signal: ctrl.signal })
  el.id = 'gShow'
  const tool = (id, label, icon) =>
    '<button class="glass" aria-label="' + label + '" data-key="' + id + '">' + I(icon) + '</button>'
  el.innerHTML =
    '<canvas></canvas><div class="gTools">' +
    tool('back', 'Çık ve kaydet', 'X') +
    '<div>' +
    c.client +
    '</div>' +
    tool('audio', 'Müzik', 'VolumeX') +
    tool('view', 'Kamera değiştir', 'Camera') +
    tool('hud', 'Sinematik görünüm', 'EyeOff') +
    '</div><div class="gControls" aria-live="polite"></div>'
  app.inert = true
  document.body.append(el)
  const controls = el.querySelector('.gControls'),
    canvas = el.querySelector('canvas')
  let stage,
    music,
    view = 0,
    t = 0,
    start = 0,
    ready = false,
    finished = replay,
    feedback = ''
  function fallback() {
    canvas.outerHTML = '<div class="gStill gPic' + id + '"></div>'
    stage?.dispose()
    stage = null
    el.querySelector('[data-key=view]').hidden = true
  }
  try {
    stage = pier(canvas, id, b.plan)
  } catch {
    fallback()
  }
  const speaker = el.querySelector('[data-key=audio]')
  function audio() {
    if (music) {
      music.stop()
      music = null
    } else
      try {
        music = ensemble(b.plan[1], id)
      } catch {
        speaker.disabled = true
      }
    speaker.innerHTML = I(music ? 'Volume2' : 'VolumeX')
    speaker.setAttribute('aria-pressed', String(!!music))
  }
  if (opts.ac) audio()
  function draw() {
    if (finished) {
      controls.innerHTML =
        '<small class="gTag">' +
        (replay ? 'ARŞİVDEN  /  ' : '') +
        c.name +
        '</small><div class="gStars">' +
        '★'.repeat(finished.stars) +
        '<span>' +
        '★'.repeat(5 - finished.stars) +
        '</span></div><b>' +
        finished.score +
        ' puan · ' +
        E.money(finished.net) +
        ' net</b><button class="action primary" data-key="back">' +
        (replay ? 'Arşive dön' : 'Misafir yorumunu oku') +
        '</button>'
      return
    }
    controls.innerHTML =
      '<small class="gTag">' +
      (feedback || c.name) +
      '  /  ' +
      (b.step + 1) +
      ' · 3</small><h2>' +
      c.cues[b.step] +
      '</h2><button class="gBeat" data-key="cue" aria-label="' +
      c.cues[b.step] +
      '"><i></i><b>Bekle</b></button><div>Halka yeşile döndüğünde dokun</div>'
    start = t
    ready = false
  }
  draw()
  function act(key) {
    if (key === 'back') {
      ctrl.abort()
      music?.stop()
      stage?.dispose()
      el.remove()
      app.inert = false
      opts.leave()
      return
    }
    if (key === 'view') view = (view + 1) % 3
    if (key === 'audio') audio()
    if (key === 'hud') el.classList.toggle('gFilm')
    if (key === 'cue' && !finished && t - start > 0.38 && !el.classList.contains('gFilm')) {
      if (!G.cue(s, b.step, ready)) return
      feedback = ready ? 'Tam zamanında' : 'Zamanlama kaçtı'
      if (!opts.reduce) view = [0, 1, 2, 1][b.step]
      if (b.step === 3) finished = G.settle(s, E)
      opts.save()
      draw()
    }
  }
  on(el, 'click', (e) => {
    e.stopPropagation()
    act(e.target.closest('button')?.dataset.key)
  })
  on(window, 'keydown', (e) => {
    if (e.repeat) return
    if (e.key === 'Escape') act('back')
    if (e.code === 'Space') {
      e.preventDefault()
      act('cue')
    }
  })
  on(document, 'visibilitychange', () => {
    if (document.hidden) music?.pause()
    else music?.resume()
  })
  return (dt) => {
    t += dt
    if (stage)
      try {
        stage.paint(t, view, finished ? 3 : b.step, opts.reduce)
      } catch {
        fallback()
      }
    if (!finished) {
      const phase = Math.abs(1 - ((t - start) % 2.8) / 1.4)
      const beat = controls.querySelector('.gBeat')
      if (!opts.reduce) beat.firstChild.style.transform = 'scale(' + (1 + phase * 0.53) + ')'
      const now = phase < (opts.reduce ? 0.55 : 0.32)
      if (now !== ready) {
        ready = now
        beat.classList.toggle('hit', now)
        beat.lastChild.textContent = now ? 'Şimdi' : 'Bekle'
      }
    }
  }
}
