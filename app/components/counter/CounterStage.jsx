'use client'

import { useEffect, useRef } from 'react'
import { createShutterField } from './shutterField'
import './counter-hero.css'

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const seg = (p, a, b) => clamp((p - a) / (b - a))
const lerp = (a, b, t) => a + (b - a) * t
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const out = (t) => 1 - Math.pow(1 - t, 3)
const back = (t) => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2)

const CHAPTERS = [
  { n: 'I', label: 'The market', at: 0 },
  { n: 'II', label: 'Two sides', at: 0.72 },
  { n: 'III', label: 'The answer', at: 0.93 },
]

const BRIEF = [
  ['Contest', 'Best shelf display'],
  ['Audience', 'Selected retailers'],
  ['Entry', 'Shelf photo · verified'],
  ['Window', '01 – 31 Jan'],
]

const ANSWERS = [
  ['09:10', 'Sent to selected retailers'],
  ['09:12', 'Seen at the counter'],
  ['09:14', 'Contest joined'],
  ['09:16', 'Shelf photo verified'],
]

function Chars({ text, from = 0 }) {
  return text.split('').map((c, i) => (
    <span className="cx-ch" data-k="" key={i} style={{ '--i': from + i }}>{c === ' ' ? '\u00a0' : c}</span>
  ))
}

export default function CounterStage({ fontClassName }) {
  const refs = useRef({})
  const ref = (key) => (el) => { refs.current[key] = el }

  useEffect(() => {
    const $ = refs.current
    const { section, stage } = $
    const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)')
    const portraitMQ = window.matchMedia('(max-aspect-ratio: 1/1), (max-width: 760px)')
    const fineMQ = window.matchMedia('(pointer: fine)')
    const field = createShutterField($.canvas)
    const chars = [...stage.querySelectorAll('.cx-title [data-k]')]
    const typeLines = [...stage.querySelectorAll('.cx-type')]
    const answerLines = [...stage.querySelectorAll('.cx-answer')]
    const chapterEls = [...stage.querySelectorAll('.cx-chapter')]
    let reduced = reduceMQ.matches
    let portrait = portraitMQ.matches
    let W = 0
    let H = 0
    let hdr = 0
    let L = null
    let centers = []
    const widths = chars.map(() => 62)
    let pointer = null
    let sp = -1
    let last = performance.now()
    let raf = 0
    let running = false
    let lastActive = -1

    section.classList.add('is-live')

    function measureFromStage(el) {
      const a = el.getBoundingClientRect()
      const s = stage.getBoundingClientRect()
      return { left: a.left - s.left - 14, right: a.right - s.left + 14, top: a.top - s.top - 14, bottom: a.bottom - s.top + 14 }
    }

    function layout() {
      reduced = reduceMQ.matches
      portrait = portraitMQ.matches
      hdr = Math.round(document.querySelector('.pill-nav')?.getBoundingClientRect().bottom || 0)
      W = stage.clientWidth
      H = stage.clientHeight
      stage.style.setProperty('--hdr', `${hdr}px`)
      const area = H - hdr
      const gut = Math.max(clamp(W * 0.034, 20, 56), (window.innerWidth - 1240) / 2)

      // Portrait: size the headline from the room left once the tag and info band are placed.
      if (portrait) {
        const band = stage.querySelector('.cx-band')
        const kick = stage.querySelector('.cx-kicker')
        const avail = H - hdr - band.offsetHeight - kick.offsetHeight - 40
        stage.style.setProperty('--tfs', `${clamp(Math.min(avail / 2.3, W * 0.21), 42, 200)}px`)
      } else {
        stage.style.removeProperty('--tfs')
      }

      let sw
      let b
      let c
      let seam0
      let ratio = 1.3
      if (portrait) {
        // Each half: label and copy on top, the slip (landscape here) centred in what remains.
        const half = area / 2
        const topOf = (el) => 14 + el.querySelector('.cx-label').offsetHeight + 8 + el.querySelector('.cx-says').offsetHeight + 12
        const tb = topOf($.brandHalf)
        const tc = topOf(stage.querySelector('.cx-counter .cx-half'))
        const ab = half - tb - 12
        const ac = half - tc - 40
        ratio = 0.72
        sw = clamp(Math.min(W - gut * 2, 340, Math.min(ab, ac) / ratio), 110, 340)
        seam0 = hdr + half
        b = { x: W * 0.5, y: hdr + tb + ab / 2 }
        c = { x: W * 0.5, y: seam0 + tc + ac / 2 }
      } else {
        sw = clamp(Math.min(W * 0.18, (area * 0.38) / 1.3), 200, 300)
        seam0 = W / 2
        b = { x: W * 0.25, y: hdr + area * 0.36 }
        c = { x: W * 0.75, y: hdr + area * 0.36 }
      }
      const sh = sw * ratio
      stage.style.setProperty('--sw', `${sw}px`)
      stage.style.setProperty('--sr', ratio)
      L = { sw, sh, b, c, seam0 }
      $.idle.style.transform = `translate3d(${c.x}px, ${c.y}px, 0) translate(-50%, -50%)`

      const lw = portrait ? Math.min(W - gut * 2, 320) : Math.max(sw, 300)
      $.log.style.width = `${lw}px`
      const logH = $.log.offsetHeight
      $.log.style.transform = `translate3d(${b.x - lw / 2}px, ${b.y - logH / 2}px, 0)`
      let d
      if (portrait) {
        const sx = c.x
        const sy = c.y - sh / 2 - 6
        const ey = b.y + logH / 2 + 8
        d = `M${sx} ${sy} V${seam0 - 10} H${b.x} V${ey}`
      } else {
        const sx = c.x - sw / 2 - 6
        const sy = c.y + sh * 0.18
        const ex = b.x + lw / 2 + 10
        const ey = b.y + logH * 0.25
        d = `M${sx} ${sy} H${seam0} V${ey} H${ex}`
      }
      $.returnPath.setAttribute('d', d)
      $.returnSvg.setAttribute('viewBox', `0 0 ${W} ${H}`)

      const prev = $.act1.style.transform
      $.act1.style.transform = 'none'
      chars.forEach((el) => { el.style.fontVariationSettings = "'wdth' 62" })
      const s = stage.getBoundingClientRect()
      centers = chars.map((el) => {
        const r = el.getBoundingClientRect()
        return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2 }
      })
      widths.fill(62)
      const zones = [...$.act1.querySelectorAll('[data-zone]')].map(measureFromStage)
      $.act1.style.transform = prev

      const focus = portrait ? { x: W * 0.5, y: hdr + area * 0.24 } : { x: W * 0.68, y: hdr + area * 0.34 }
      field.resize(W, H, { mobile: portrait, focus, reduced })
      field.setZones(zones)
    }

    function progress() {
      const rect = section.getBoundingClientRect()
      const total = rect.height - H
      return total > 0 ? clamp(-rect.top / total) : 0
    }

    function setInert(el, value) {
      if (el.inert !== value) el.inert = value
    }

    function render(p, now, dt) {
      const exit = out(seg(p, 0.07, 0.19))
      const wake = seg(p, 0.1, 0.2)
      const zoom = reduced ? 0 : ease(seg(p, 0.17, 0.41))
      const fieldGone = reduced ? seg(p, 0.18, 0.3) : seg(p, 0.39, 0.43)
      const sidesIn = reduced ? seg(p, 0.18, 0.3) : seg(p, 0.37, 0.41)

      $.act1.style.opacity = 1 - exit
      $.act1.style.transform = reduced ? 'none' : `translate3d(0, ${-exit * H * 0.07}px, 0)`
      $.act1.style.visibility = exit > 0.99 ? 'hidden' : 'visible'
      setInert($.act1, exit > 0.5)

      $.canvas.style.opacity = 1 - fieldGone
      if (fieldGone < 1) {
        field.draw(now, dt, { zoom, wake, exit, reduced, pointer: zoom < 0.02 && !reduced ? pointer : null })
      }

      const seamT = reduced ? 1 : ease(seg(p, 0.42, 0.52))
      const seam = lerp(0, L.seam0, seamT)
      const shift = seam - L.seam0
      if (portrait) {
        $.brand.style.clipPath = `inset(0 0 ${H - seam}px 0)`
        $.counter.style.clipPath = `inset(${seam}px 0 0 0)`
        $.brandHalf.style.transform = `translate3d(0, ${shift}px, 0)`
      } else {
        $.brand.style.clipPath = `inset(0 ${W - seam}px 0 0)`
        $.counter.style.clipPath = `inset(0 0 0 ${seam}px)`
        $.brandHalf.style.transform = `translate3d(${shift}px, 0, 0)`
      }
      $.counter.style.opacity = sidesIn
      $.brand.style.opacity = reduced ? sidesIn : 1
      const sidesShown = sidesIn > 0.01
      $.counter.style.visibility = sidesShown ? 'visible' : 'hidden'
      $.brand.style.visibility = sidesShown && seamT > 0 ? 'visible' : 'hidden'

      const appear = reduced ? sidesIn : out(seg(p, 0.46, 0.5))
      const cross = reduced ? 0.5 : ease(seg(p, 0.54, 0.67))
      $.idle.style.opacity = reduced ? 0 : sidesIn * (1 - seg(p, 0.55, 0.6))
      const arc = Math.sin(cross * Math.PI)
      let x = lerp(L.b.x, L.c.x, cross)
      let y = lerp(L.b.y, L.c.y, cross)
      if (portrait) x += arc * 22
      else y -= arc * 46
      const rot = reduced ? 0 : lerp(-4, 2.5, cross) - arc * 3
      const lift = reduced ? 0 : (1 - appear) * 36
      const slipT = `translate3d(${x - L.sw / 2}px, ${y - L.sh / 2 + lift}px, 0) rotate(${rot}deg)`
      $.slipBrand.style.transform = slipT
      $.slipCounter.style.transform = slipT
      $.slipBrand.style.opacity = appear
      $.slipCounter.style.opacity = appear
      typeLines.forEach((el, i) => {
        el.style.setProperty('--r', reduced ? 1 : seg(p, 0.465 + i * 0.013, 0.485 + i * 0.013).toFixed(3))
      })

      const stampT = seg(p, 0.77, 0.8)
      $.stamp.style.opacity = stampT > 0 ? Math.min(1, stampT * 3) : 0
      $.stamp.style.transform = `rotate(-9deg) scale(${reduced ? 1 : lerp(1.9, 1, back(stampT))})`

      const ret = seg(p, 0.79, 0.87)
      $.returnPath.style.strokeDashoffset = 1 - ret
      $.returnSvg.style.opacity = ret > 0 ? 1 : 0
      answerLines.forEach((el, i) => {
        const t = i === 0 ? seg(p, 0.66, 0.69) : seg(p, 0.82 + (i - 1) * 0.022, 0.845 + (i - 1) * 0.022)
        el.style.opacity = t
        el.style.transform = `translate3d(${reduced ? 0 : (1 - t) * -10}px, 0, 0)`
      })
      const logIn = seg(p, 0.65, 0.69)
      $.log.style.opacity = logIn
      $.log.style.visibility = logIn > 0 ? 'visible' : 'hidden'

      const show = (el, t) => {
        el.style.opacity = t
        el.style.transform = reduced ? 'none' : `translate3d(0, ${(1 - t) * 18}px, 0)`
        el.style.visibility = t > 0.01 ? 'visible' : 'hidden'
        setInert(el, t < 0.6)
      }
      const leave = 1 - seg(p, 0.78, 0.82)
      show($.say2b, seg(p, 0.5, 0.56) * leave)
      show($.say2c, seg(p, 0.64, 0.7) * leave)
      show($.say3b, seg(p, 0.84, 0.9))
      show($.say3c, seg(p, 0.86, 0.92))

      const active = p < 0.36 ? 0 : p < 0.78 ? 1 : 2
      if (active !== lastActive) {
        lastActive = active
        chapterEls.forEach((el, i) => el.setAttribute('aria-current', i === active ? 'step' : 'false'))
      }
      $.meterFill.style.transform = `scaleY(${p})`
      $.meterFillX.style.transform = `scaleX(${p})`
      stage.classList.toggle('on-paper', sidesIn > 0.5)

      if (!reduced && fineMQ.matches && chars.length) {
        const live = exit < 0.5 && pointer
        chars.forEach((el, i) => {
          let goal = 62
          if (live) {
            const d = Math.hypot(centers[i].x - pointer.x, (centers[i].y - pointer.y) * 1.3)
            const n = Math.max(0, 1 - d / 240)
            goal = 62 + 50 * n * n
          }
          const next = widths[i] + (goal - widths[i]) * (1 - Math.exp(-dt * 9))
          if (Math.abs(next - widths[i]) > 0.04) {
            widths[i] = next
            el.style.fontVariationSettings = `'wdth' ${next.toFixed(1)}`
          }
        })
      }
    }

    function frame(now) {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const p = progress()
      if (sp < 0 || reduced) sp = p
      else sp += (p - sp) * (1 - Math.exp(-dt * 8))
      if (Math.abs(p - sp) < 0.0002) sp = p
      render(sp, now, dt)
    }

    function start() {
      if (running) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }

    function stop() {
      running = false
      cancelAnimationFrame(raf)
    }

    layout()
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start()
      else stop()
    })
    io.observe(section)
    const ro = new ResizeObserver(() => layout())
    ro.observe(stage)
    let disposed = false
    document.fonts?.ready.then(() => { if (!disposed) layout() })

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      const s = stage.getBoundingClientRect()
      pointer = { x: e.clientX - s.left, y: e.clientY - s.top }
    }
    const onLeave = () => { pointer = null }
    const onMedia = () => layout()
    const onGo = (e) => {
      const btn = e.target.closest('[data-go]')
      if (!btn) return
      e.preventDefault()
      const rect = section.getBoundingClientRect()
      const top = window.scrollY + rect.top + Number(btn.dataset.go) * (rect.height - H)
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    reduceMQ.addEventListener('change', onMedia)
    portraitMQ.addEventListener('change', onMedia)
    stage.addEventListener('click', onGo)

    return () => {
      disposed = true
      stop()
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      reduceMQ.removeEventListener('change', onMedia)
      portraitMQ.removeEventListener('change', onMedia)
      stage.removeEventListener('click', onGo)
    }
  }, [])

  return (
    <section className={`cx ${fontClassName}`} id="home" ref={ref('section')} aria-labelledby="cx-title">
      <div className="cx-stage" ref={ref('stage')}>
        <canvas className="cx-field" ref={ref('canvas')} aria-hidden="true" />

        <div className="cx-act1" ref={ref('act1')}>
          <p className="cx-kicker cx-mono" data-zone="">
            <span className="cx-dot" aria-hidden="true" /> India&apos;s first trade communication &amp; engagement platform
          </p>
          <h1 className="cx-title" id="cx-title" data-zone="" aria-label="1.5 crore counters. One conversation.">
            <span className="cx-line" aria-hidden="true"><Chars text="1.5 CRORE" /></span>
            <span className="cx-line" aria-hidden="true"><Chars text="COUNTERS." from={9} /></span>
            <span className="cx-line cx-line-serif" aria-hidden="true">
              <span className="cx-ch" style={{ '--i': 20 }}>One</span>{' '}
              <span className="cx-ch" style={{ '--i': 23 }}>conversation.</span>
            </span>
          </h1>
          <div className="cx-band">
            <div className="cx-intro">
              <p>
                PAYTII connects brands with India&apos;s general-trade retailers. Contests, launches and quizzes reach the
                counter clearly — and the counter answers back.
              </p>
              <div className="cx-actions">
                <a className="cx-cta" href="#contact">Get early access <span aria-hidden="true">↗</span></a>
                <a className="cx-link" href="#home" data-go="0.6">Follow one contest <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <dl className="cx-ledger" aria-label="Market context">
              <div><dt>₹65L Cr</dt><dd>General trade opportunity</dd></div>
              <div><dt>1.5 Cr+</dt><dd>Retailers across India</dd></div>
              <div><dt>Real-time</dt><dd>Participation &amp; verified feedback</dd></div>
            </dl>
          </div>
        </div>

        <div className="cx-side cx-counter" ref={ref('counter')}>
          <div className="cx-half">
            <p className="cx-label cx-mono"><b>02</b> The counter</p>
            <div className="cx-says">
              <div className="cx-say" ref={ref('say2c')}>
                <h2>The shop sees exactly <em>how to win.</em></h2>
                <p className="cx-mono">Plain rules on the retailer&apos;s phone. Snap the shelf, enter in seconds.</p>
              </div>
              <div className="cx-say" ref={ref('say3c')}>
                <h2>Entered in <em>one tap.</em></h2>
                <p className="cx-mono">Right at the counter, between customers.</p>
                <a className="cx-cta cx-cta-ink" href="#contact">Get the retailer app <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
          <p className="cx-idle cx-mono" ref={ref('idle')}><i aria-hidden="true" /> 09:11 · No word from brands this week</p>
          <div className="cx-slip cx-slip-counter" ref={ref('slipCounter')} aria-hidden="true"><div className="cx-slip-in">
            <div className="cx-slip-top cx-mono"><span>Estate Tea</span><span>New contest</span></div>
            <p className="cx-slip-big">Show your<br /><em>best shelf.</em></p>
            <p className="cx-slip-meta cx-mono">Estate Tea display contest<br />Snap your shelf · till 31 Jan</p>
            <span className="cx-slip-order cx-mono">Snap &amp; enter <i>→</i></span>
            <span className="cx-stamp cx-mono" ref={ref('stamp')}>Verified<br />09:16</span>
          </div></div>
        </div>

        <div className="cx-side cx-brand" ref={ref('brand')}>
          <div className="cx-half" ref={ref('brandHalf')}>
            <p className="cx-label cx-mono"><b>01</b> The brand desk</p>
            <div className="cx-says">
              <div className="cx-say" ref={ref('say2b')}>
                <h2>You set the contest <em>once.</em></h2>
                <p className="cx-mono">Contest, audience, entry rules and window — set from the brand desk.</p>
              </div>
              <div className="cx-say" ref={ref('say3b')}>
                <h2>The answer <em>comes back.</em></h2>
                <p className="cx-mono">Seen, joined, verified — visible as it happens.</p>
                <a className="cx-cta" href="#contact">Bring your brand to PAYTII <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
          <div className="cx-slip cx-slip-brand" ref={ref('slipBrand')} aria-hidden="true"><div className="cx-slip-in">
            <div className="cx-slip-top cx-mono"><span>Contest Nº 012</span><span>Draft</span></div>
            <ul>
              {BRIEF.map(([k, v]) => (
                <li className="cx-type cx-mono" key={k}><span>{k}</span><i /><b>{v}</b></li>
              ))}
            </ul>
            <span className="cx-slip-issue cx-type cx-mono">Send to counters <i>→</i></span>
            <span className="cx-slip-note cx-mono">Illustrative contest</span>
          </div></div>
          <div className="cx-log" ref={ref('log')} aria-hidden="true">
            <p className="cx-mono">Contest Nº 012 — entries</p>
            <ul>
              {ANSWERS.map(([t, a]) => (
                <li className="cx-answer cx-mono" key={a}><time>{t}</time><span>{a}</span></li>
              ))}
            </ul>
          </div>
        </div>

        <svg className="cx-return" ref={ref('returnSvg')} aria-hidden="true" preserveAspectRatio="none">
          <path ref={ref('returnPath')} pathLength="1" />
        </svg>

        <nav className="cx-chapters" aria-label="Story chapters">
          <span className="cx-meter" aria-hidden="true"><i ref={ref('meterFill')} /><i ref={ref('meterFillX')} /></span>
          {CHAPTERS.map((c) => (
            <a className="cx-chapter cx-mono" href="#home" data-go={c.at} key={c.n}>
              <b>{c.n}</b><span>{c.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}
