// An elevation drawing of a market street: every cell is a shopfront with a
// signboard, a lit interior, a counter and a rolling shutter.

const FALLBACK = {
  night: '#0b1813',
  facades: ['#11221b', '#132720', '#0f1e18', '#152a22'],
  signs: ['#d9622b', '#c99a3e', '#93402b', '#d8cdb2', '#3e6f58', '#44547d', '#d9622b'],
  packs: ['#e0672c', '#d2a443', '#2f6b52', '#a4432b', '#f1e6cf', '#44547d'],
  warm: '#efb566',
  tube: '#f1e6cf',
  shutter: '#21332b',
  rib: '#2d443a',
  edge: '#4a6357',
  counter: '#4b3a29',
  counterTop: '#8a6a45',
  signal: '#f26722',
  paper: '#f1e6cf',
  ink: '#0b1813',
}

// Reads the --f-* / --p-* palette tokens (see app/palette.css).
function readPalette(el) {
  const cs = getComputedStyle(el)
  const one = (name, fallback) => cs.getPropertyValue(name).trim() || fallback
  const list = (name, fallback) => {
    const raw = cs.getPropertyValue(name).trim()
    return raw ? raw.split(',').map((v) => v.trim()) : fallback
  }
  return {
    night: one('--f-night', FALLBACK.night),
    facades: list('--f-facades', FALLBACK.facades),
    signs: list('--f-signs', FALLBACK.signs),
    packs: list('--f-packs', FALLBACK.packs),
    warm: one('--f-warm', FALLBACK.warm),
    tube: one('--f-tube', FALLBACK.tube),
    shutter: one('--f-shutter', FALLBACK.shutter),
    rib: one('--f-rib', FALLBACK.rib),
    edge: one('--f-edge', FALLBACK.edge),
    counter: one('--f-counter', FALLBACK.counter),
    counterTop: one('--f-counter-top', FALLBACK.counterTop),
    signal: one('--p-signal', FALLBACK.signal),
    paper: one('--p-paper', FALLBACK.paper),
    ink: one('--p-ink', FALLBACK.ink),
  }
}

function isLight(hex) {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h.slice(0, 6), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return 0.299 * r + 0.587 * g + 0.114 * b > 150
}
function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

export function createShutterField(canvas) {
  const ctx = canvas.getContext('2d')
  let W = 0
  let H = 0
  let dpr = 1
  let cw = 0
  let ch = 0
  let g = 0
  let signH = 0
  let op = { x: 0, y: 0, w: 0, h: 0 }
  let cells = []
  let target = null
  let zones = []
  let started = 0
  let flickerAt = 0
  let C = FALLBACK

  function resize(width, height, { mobile, focus, reduced }) {
    const firstRun = started === 0
    C = readPalette(canvas)
    W = width
    H = height
    dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)

    cw = mobile ? 58 : Math.max(76, Math.min(104, W / 15))
    ch = cw * 1.14
    g = cw * 0.07
    signH = ch * 0.19
    const opY = g + signH + g * 0.8
    op = { x: g, y: opY, w: cw - 2 * g, h: ch - opY - g * 1.2 }

    const cols = Math.ceil(W / cw) + 1
    const rows = Math.ceil(H / ch) + 1
    const ox = (W - cols * cw) / 2
    const oy = (H - rows * ch) / 2
    const r = rng(1207)
    cells = []
    let best = null
    let bestDistance = Infinity

    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const roll = r()
        const base = roll < 0.17 ? 1 : roll < 0.58 ? 0.3 + r() * 0.38 : 0.03 + r() * 0.14
        const packs = []
        for (let shelf = 0; shelf < 2; shelf += 1) {
          let x = 0.06 + r() * 0.06
          while (x < 0.86) {
            const w = 0.07 + r() * 0.08
            if (x + w > 0.94) break
            packs.push({ shelf, x, w, h: 0.11 + r() * 0.12, c: C.packs[Math.floor(r() * C.packs.length)] })
            x += w + 0.015 + r() * 0.05
          }
        }
        const sign = C.signs[Math.floor(r() * C.signs.length)]
        const cell = {
          x: ox + col * cw,
          y: oy + row * ch,
          base,
          open: 0,
          delay: 0,
          flicker: 0,
          tube: r() < 0.38,
          facade: C.facades[Math.floor(r() * C.facades.length)],
          sign,
          signInk: isLight(sign) ? C.ink : C.paper,
          marks: [0.18 + r() * 0.36, 0.12 + r() * 0.2],
          packs,
        }
        const d = Math.hypot(cell.x + cw / 2 - focus.x, cell.y + ch / 2 - focus.y)
        if (d < bestDistance) {
          bestDistance = d
          best = cell
        }
        cells.push(cell)
      }
    }

    target = best
    target.tube = true
    target.base = 1
    target.sign = C.signal
    target.signInk = isLight(C.signal) ? C.ink : C.paper

    const reach = Math.hypot(W, H)
    cells.forEach((cell) => {
      const d = Math.hypot(cell.x - target.x, cell.y - target.y)
      cell.delay = firstRun && !reduced ? 250 + (d / reach) * 1500 + r() * 380 : 0
      if (!firstRun || reduced) cell.open = cell.base
    })
    if (firstRun) started = performance.now()
  }

  function setZones(rects) {
    zones = rects
  }

  function inZone(cell) {
    return zones.some((z) => cell.x + cw > z.left && cell.x < z.right && cell.y + ch > z.top && cell.y < z.bottom)
  }

  function drawCell(cell, isTarget) {
    const { x, y } = cell
    ctx.fillStyle = cell.facade
    ctx.fillRect(x + g * 0.5, y + g * 0.5, cw - g, ch - g)

    const lit = 0.06 + 0.94 * cell.open
    const signW = cw - 2 * g
    ctx.globalAlpha = lit
    ctx.fillStyle = cell.sign
    ctx.fillRect(x + g, y + g, signW, signH)
    ctx.globalAlpha = lit * 0.6
    ctx.fillStyle = cell.signInk
    ctx.fillRect(x + g + signW * 0.12, y + g + signH * 0.34, signW * cell.marks[0], signH * 0.16)
    ctx.fillRect(x + g + signW * 0.12, y + g + signH * 0.62, signW * cell.marks[1], signH * 0.1)
    if (isTarget) {
      ctx.fillRect(x + g + signW * 0.62, y + g + signH * 0.3, signH * 0.42, signH * 0.42)
    }
    ctx.globalAlpha = 1

    const ox = x + op.x
    const oy = y + op.y
    const flick = cell.flicker > 0 ? 0.55 + 0.45 * Math.round(Math.sin(cell.flicker * 60) * 0.5 + 0.5) : 1
    ctx.globalAlpha = flick
    ctx.fillStyle = cell.tube ? C.tube : C.warm
    ctx.fillRect(ox, oy, op.w, op.h)
    ctx.globalAlpha = 1

    ctx.fillStyle = 'rgba(56, 40, 24, 0.3)'
    const shelves = [0.36, 0.62]
    shelves.forEach((s) => ctx.fillRect(ox, oy + op.h * s, op.w, Math.max(1, op.h * 0.025)))
    cell.packs.forEach((p) => {
      const bottom = oy + op.h * shelves[p.shelf]
      const ph = op.h * p.h
      ctx.fillStyle = p.c
      ctx.fillRect(ox + op.w * p.x, bottom - ph, op.w * p.w, ph)
      ctx.fillStyle = 'rgba(255, 248, 230, 0.4)'
      ctx.fillRect(ox + op.w * p.x, bottom - ph * 0.62, op.w * p.w, ph * 0.16)
    })

    ctx.fillStyle = C.counter
    ctx.fillRect(ox, oy + op.h * 0.78, op.w, op.h * 0.22)
    ctx.fillStyle = C.counterTop
    ctx.fillRect(ox - op.w * 0.02, oy + op.h * 0.76, op.w * 1.04, op.h * 0.035)

    const shutterH = op.h * (1 - cell.open)
    if (shutterH > 0.4) {
      ctx.fillStyle = C.shutter
      ctx.fillRect(ox, oy, op.w, shutterH)
      const step = op.h / 15
      ctx.fillStyle = C.rib
      for (let yy = oy + step * 0.5; yy < oy + shutterH - step * 0.3; yy += step) {
        ctx.fillRect(ox, yy, op.w, Math.max(0.6, step * 0.2))
      }
      ctx.fillStyle = C.edge
      ctx.fillRect(ox, oy + shutterH - step * 0.5, op.w, step * 0.5)
      ctx.fillRect(ox + op.w * 0.44, oy + shutterH - step * 0.15, op.w * 0.12, step * 0.35)
    }
  }

  function draw(now, dt, { zoom, wake, exit, pointer, reduced }) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.fillStyle = C.night
    ctx.fillRect(0, 0, W, H)
    if (!target) return

    const fx = target.x + op.x + op.w / 2
    const fy = target.y + op.y + op.h * 0.52
    const Z = Math.max(W / op.w, H / op.h) * 1.12
    const s = Math.pow(Z, zoom)
    const px = fx + (W / 2 - fx) * zoom
    const py = fy + (H / 2 - fy) * zoom
    ctx.translate(px, py)
    ctx.scale(s, s)
    ctx.translate(-fx, -fy)

    const vx0 = fx - px / s
    const vy0 = fy - py / s
    const vx1 = vx0 + W / s
    const vy1 = vy0 + H / s
    const elapsed = now - started
    const k = 1 - Math.exp(-dt * (reduced ? 60 : 6.5))

    if (!reduced && now - flickerAt > 900) {
      flickerAt = now
      const cell = cells[Math.floor(Math.random() * cells.length)]
      if (cell.tube && cell !== target) cell.flicker = 0.32
    }

    for (const cell of cells) {
      if (cell.x + cw < vx0 || cell.x > vx1 || cell.y + ch < vy0 || cell.y > vy1) continue
      const isTarget = cell === target
      let goal = elapsed > cell.delay ? cell.base : 0
      if (pointer) {
        const d = Math.hypot(cell.x + cw / 2 - pointer.x, cell.y + ch / 2 - pointer.y)
        const near = Math.max(0, 1 - d / 210)
        goal = Math.max(goal, near * near * (3 - 2 * near))
      }
      if (!isTarget && inZone(cell)) goal = Math.min(goal, 0.06 + 0.94 * exit)
      goal += (1 - goal) * wake
      if (isTarget && elapsed > cell.delay) goal = 1
      cell.open += (goal - cell.open) * k
      if (cell.flicker > 0) cell.flicker = Math.max(0, cell.flicker - dt)
      drawCell(cell, isTarget)
    }
  }

  return { resize, setZones, draw }
}
