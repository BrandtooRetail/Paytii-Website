'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { GeoMap, Shelf } from './Shelf'

const STEPS = [
  { title: 'Capture store photo', copy: 'The retailer or a field user captures the store or shelf photo in the app.' },
  { title: 'Geo-location validation', copy: 'The location is validated against the mapped outlet profile.' },
  { title: 'AI image analysis', copy: 'The image is analysed for the display elements the program requires.' },
  { title: 'Compliance check', copy: 'The result is checked against the brand’s program criteria.' },
  { title: 'Verified submission', copy: 'A verified submission is recorded for the brand.' },
]

// Timeline units: a short "rejected attempt" intro, then one unit per step.
const INTRO = 0.6
const TOTAL = INTRO + STEPS.length
const HOLD = 0.5
const UNIT_MS = 1700
const COMPACT = '(max-width: 860px), (max-aspect-ratio: 1/1)'

const BOXES = [
  { d: 'M164 73h152v32H164z', tag: [164, 63], label: 'Banner', conf: 97 },
  { d: 'M173 116h134v36H173z', tag: [173, 106], label: 'Brand facing ×6', conf: 94 },
  { d: 'M114 194h212v16H114z', tag: [114, 184], label: 'Shelf strip', conf: 91 },
]

const CHECKS = ['Geo-location', 'Display elements', 'Program criteria']

const FEED = [
  ['Pune', 'Kirana', 'Verified · 3.8 s', true],
  ['Indore', 'General store', 'Re-take · banner not visible', false],
  ['Lucknow', 'Kirana', 'Verified · 4.1 s', true],
  ['Kochi', 'Provision store', 'Verified · 3.2 s', true],
  ['Jaipur', 'Kirana', 'Re-take · outside geofence', false],
  ['Nagpur', 'General store', 'Verified · 3.9 s', true],
  ['Patna', 'Kirana', 'Verified · 4.4 s', true],
]

const clamp = (v) => Math.min(1, Math.max(0, v))
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const lerp = (a, b, t) => a + (b - a) * t

function Roll({ text }) {
  return (
    <span className="vf-roll">
      <span className="vf-sr">{text}</span>
      <span aria-hidden="true">
        {[...text].map((c, i) =>
          /\d/.test(c) ? (
            <span className="vf-roll-d" key={i}>
              <span style={{ transform: `translateY(${-Number(c) * 10}%)` }}>
                {'0123456789'.split('').map((n) => <span key={n}>{n}</span>)}
              </span>
            </span>
          ) : (
            <span key={i}>{c === ' ' ? '\u00a0' : c}</span>
          ),
        )}
      </span>
    </span>
  )
}

const BLADES = Array.from({ length: 6 }, (_, k) => {
  const a = (k * Math.PI) / 3
  const b = a + 1.15
  return `M${(20 + 11 * Math.cos(a)).toFixed(2)} ${(20 + 11 * Math.sin(a)).toFixed(2)}L${(20 + 17 * Math.cos(b)).toFixed(2)} ${(20 + 17 * Math.sin(b)).toFixed(2)}`
}).join('')

function Aperture({ n, t }) {
  return (
    <span className="vf-ap" aria-hidden="true">
      <svg viewBox="0 0 40 40">
        <circle className="vf-ap-ring" cx="20" cy="20" r="18" />
        <path className="vf-ap-blades" d={BLADES} style={{ transform: `rotate(${t * 120}deg) scale(${1 - t * 0.12})` }} />
      </svg>
      <b>{String(n).padStart(2, '0')}</b>
    </span>
  )
}

export default function VerifyRun({ fontClassName }) {
  const section = useRef(null)
  const card = useRef(null)
  const photo = useRef(null)
  const player = useRef(0)
  const [u, setU] = useState(0)
  const [mode, setMode] = useState('static')

  const play = useCallback((from) => {
    cancelAnimationFrame(player.current)
    const start = performance.now()
    const tick = (now) => {
      const next = Math.min(TOTAL, from + (now - start) / UNIT_MS)
      setU(next)
      if (next < TOTAL) player.current = requestAnimationFrame(tick)
    }
    player.current = requestAnimationFrame(tick)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia(COMPACT)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    let io = null

    const read = () => {
      raf = 0
      const rect = section.current.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const p = total > 0 ? clamp(-rect.top / total) : 0
      setU(Math.min(TOTAL, p * (TOTAL + HOLD)))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read) }

    const setup = () => {
      window.removeEventListener('scroll', onScroll)
      io?.disconnect()
      cancelAnimationFrame(player.current)

      if (reduced.matches) {
        setMode('static')
        setU(TOTAL)
      } else if (mq.matches) {
        setMode('compact')
        setU(0)
        io = new IntersectionObserver(([e]) => {
          if (e.isIntersecting) {
            play(0)
            io.disconnect()
          }
        }, { threshold: 0.45 })
        io.observe(card.current)
      } else {
        setMode('pinned')
        window.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
      }
    }

    setup()
    mq.addEventListener('change', setup)
    reduced.addEventListener('change', setup)
    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(player.current)
      io?.disconnect()
      window.removeEventListener('scroll', onScroll)
      mq.removeEventListener('change', setup)
      reduced.removeEventListener('change', setup)
    }
  }, [play])

  function choose(i) {
    if (mode === 'pinned') {
      const el = section.current
      const total = el.offsetHeight - window.innerHeight
      const target = (INTRO + i + 0.92) / (TOTAL + HOLD)
      window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + target * total, behavior: 'smooth' })
    } else if (mode === 'compact') {
      play(INTRO + i)
    } else {
      setU(INTRO + i + 1)
    }
  }

  function aim(e) {
    const r = photo.current.getBoundingClientRect()
    photo.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    photo.current.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  // Everything below is derived from the single timeline value `u`.
  const intro = clamp(u / INTRO)
  const t = STEPS.map((_, i) => clamp(u - INTRO - i))
  const phase = u < INTRO ? -1 : Math.min(STEPS.length - 1, Math.floor(u - INTRO))
  const [cap, geo, scan, comp, done] = t

  const viewfinder = clamp(cap * 6) * (1 - clamp(geo * 5))
  const flash = Math.max(0, 1 - Math.abs(cap - 0.5) * 9)
  const develop = clamp((cap - 0.5) * 2.5)
  const map = clamp(geo * 5) * (1 - clamp(scan * 6))
  const pin = ease(clamp((geo - 0.15) / 0.45))
  const ring = ease(clamp((geo - 0.1) / 0.5))
  const geoE = ease(clamp(geo / 0.8))
  const dist = Math.round(lerp(182, 6, geoE))
  const boxes = BOXES.map((_, i) => ease(clamp((scan - 0.12 - i * 0.22) / 0.3)))
  const found = boxes.filter((b) => b > 0.95).length
  const checks = CHECKS.map((_, i) => comp > 0.12 + i * 0.28)
  const stamped = done > 0.3
  const spine = clamp((u - INTRO) / STEPS.length)

  const status = phase < 0
    ? 'Previous attempt rejected'
    : ['Capturing photo…', 'Validating location…', 'Analysing image…', 'Checking program criteria…', stamped ? 'Verified submission recorded' : 'Recording submission…'][phase]

  const checkValues = [
    geo > 0.85 ? `${dist} m from outlet` : 'Awaiting location',
    scan > 0 ? `${found} of 3 found` : 'Awaiting analysis',
    'Shelf display · Jan',
  ]

  const coords = `${lerp(28.5902, 28.6139, geoE).toFixed(4)}° N, ${lerp(77.1802, 77.209, geoE).toFixed(4)}° E`
  const rejectX = ease(clamp((intro - 0.15) / 0.85))

  const confidence = Math.round(BOXES.reduce((s, b, i) => s + b.conf * boxes[i], 0) / BOXES.length)
  const rail = [
    ['Step', phase < 0 ? '00 / 05' : `${String(phase + 1).padStart(2, '0')} / 05`],
    ['Elapsed', `${(Math.max(0, u - INTRO) * 0.82).toFixed(1)} s`],
    ['GPS accuracy', geo > 0 ? `±${String(Math.round(lerp(48, 4, geoE))).padStart(2, '0')} m` : '±-- m'],
    ['Objects found', `${found} / 3`],
    ['Confidence', `${String(confidence).padStart(2, '0')}%`],
  ]
  const verdict = phase < 0 ? ['Re-take', 'is-bad'] : stamped ? ['Verified', 'is-ok'] : ['Running', '']

  return (
    <section
      className={`vf ${fontClassName} is-${mode}`}
      id="verification"
      ref={section}
      aria-labelledby="vf-title"
      style={{ '--total': TOTAL + HOLD }}
    >
      <div className="vf-stage">
        <div className="vf-copy">
          <p className="vf-kicker">03 — AI image intelligence</p>
          <h2 id="vf-title">Every store photo, <em>checked before it counts.</em></h2>
          <p className="vf-lead">
            Store photos are captured in the app, validated against location, analysed and checked
            against program requirements before submission.
          </p>

          <ol className="vf-steps" aria-label="Five-step verification journey" style={{ '--spine': spine }}>
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className={t[i] >= 1 && (i < phase || u >= TOTAL) ? 'is-done' : i === phase ? 'is-active' : ''}
              >
                <button type="button" onClick={() => choose(i)} aria-current={i === phase ? 'step' : undefined}>
                  <Aperture n={i + 1} t={t[i]} />
                  <span className="vf-step-t">{s.title}</span>
                </button>
                <div className="vf-step-c"><p>{s.copy}</p></div>
              </li>
            ))}
          </ol>
        </div>

        <div className="vf-side">
          <div className="vf-rail" aria-hidden="true">
            <div className="vf-rail-in">
              <p className="vf-rail-h">Run · Nº 0412</p>
              <dl>
                {rail.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd><Roll text={v} /></dd>
                  </div>
                ))}
              </dl>
              <p className={`vf-rail-verdict ${verdict[1]}`}><i />{verdict[0]}</p>
              <div className="vf-rail-bars">
                {t.map((v, i) => <span key={i} style={{ '--f': v }} />)}
              </div>
            </div>
          </div>

          <div className="vf-col">
          <div className="vf-deck">
            <figure className="vf-card" ref={card}>
              <div className="vf-card-top">
                <span className="vf-live"><i aria-hidden="true" />Verification pipeline</span>
                <span className="vf-status" aria-live="polite">{status}</span>
              </div>

              <div
                className={`vf-photo${viewfinder > 0.05 ? ' is-aiming' : ''}`}
                ref={photo}
                onPointerMove={aim}
              >
                <div
                  className="vf-shot"
                  style={{
                    filter: `blur(${(1 - develop) * 7}px) saturate(${0.3 + develop * 0.7}) brightness(${0.55 + develop * 0.45})`,
                    transform: `scale(${1.08 - develop * 0.08})`,
                  }}
                >
                  <Shelf id="vf-main" />
                </div>

                <svg className="vf-svg vf-hits" viewBox="0 0 480 300" aria-hidden="true">
                  {BOXES.map((b, i) => (
                    <g key={b.label} className={checks[1] ? 'is-ok' : ''} style={{ opacity: boxes[i] > 0 ? 1 : 0 }}>
                      <path className="vf-hit" d={b.d} pathLength="1" style={{ strokeDashoffset: 1 - boxes[i] }} />
                      <g style={{ opacity: clamp((boxes[i] - 0.7) / 0.3) }}>
                        <rect className="vf-tag" x={b.tag[0]} y={b.tag[1]} width={b.label.length * 4.6 + 30} height="10" rx="1.5" />
                        <text className="vf-tag-t" x={b.tag[0] + 4} y={b.tag[1] + 7.2}>
                          {b.label.toUpperCase()} {Math.round(b.conf * boxes[i])}%
                        </text>
                      </g>
                    </g>
                  ))}
                </svg>

                <span className="vf-beam" style={{ top: `${scan * 100}%`, opacity: scan > 0 && scan < 1 ? 1 : 0 }} aria-hidden="true" />

                <div className="vf-map" style={{ opacity: map }} aria-hidden="true">
                  <GeoMap ring={ring} pinDrop={pin} pinX={lerp(392, 286, geoE)} pinY={lerp(66, 122, geoE)} />
                  <p className="vf-map-read"><b>Geo-fence · 15 m</b><Roll text={`${String(dist).padStart(3, '0')} m`} /></p>
                </div>

                <div className="vf-finder" style={{ opacity: viewfinder }} aria-hidden="true">
                  <i /><i /><i /><i />
                  <span className="vf-focus" />
                  <p><b>● Capture</b><span>Geo-tag on</span></p>
                </div>

                <span className="vf-flash" style={{ opacity: flash }} aria-hidden="true" />
                <span className="vf-reticle" aria-hidden="true"><b>AF</b></span>

                <span className="vf-stamp-geo" style={{ opacity: develop }}>
                  <Roll text={coords} /> · 09 Jan 11:42
                </span>

                <span className={`vf-ink vf-ink-ok${stamped ? ' is-on' : ''}`} aria-hidden="true">
                  Verified<small>PAYTII · 09 Jan</small>
                </span>
              </div>

              <figcaption className="vf-meta">
                <p className="vf-store">Sri Venkateshwara General Stores</p>
                <ul className="vf-checks">
                  {CHECKS.map((c, i) => (
                    <li key={c} className={checks[i] ? 'is-ok' : phase === 3 ? 'is-wait' : ''}>
                      <span>{c}</span>
                      <b>{checkValues[i]}</b>
                      <em>{checks[i] ? 'Pass' : 'Pending'}</em>
                    </li>
                  ))}
                </ul>
                <p className="vf-result" style={{ '--fill': stamped ? 1 : done / 0.3 }}>
                  <span>Status</span><b>{stamped ? 'Verified submission recorded' : 'In progress'}</b>
                </p>
              </figcaption>
            </figure>

            <figure
              className="vf-card vf-reject"
              aria-hidden="true"
              style={{
                transform: `translateX(${rejectX * 125}%) translateY(${rejectX * 6}%) rotate(${rejectX * 10}deg)`,
                opacity: 1 - clamp((intro - 0.55) / 0.45),
                visibility: intro >= 1 ? 'hidden' : 'visible',
              }}
            >
              <div className="vf-card-top">
                <span className="vf-live is-bad"><i />Submission · 11:31</span>
                <span className="vf-status">Re-take requested</span>
              </div>
              <div className="vf-photo">
                <div className="vf-shot"><Shelf id="vf-reject" banner={false} /></div>
                <svg className="vf-svg vf-hits" viewBox="0 0 480 300">
                  <path className="vf-hit is-bad" d={BOXES[0].d} />
                  <rect className="vf-tag is-bad" x="164" y="63" width="112" height="10" rx="1.5" />
                  <text className="vf-tag-t" x="168" y="70.2">BANNER · NOT FOUND</text>
                </svg>
                <span className="vf-ink vf-ink-bad is-on">Re-take<small>Banner not visible</small></span>
              </div>
              <figcaption className="vf-meta">
                <p className="vf-store">Sri Venkateshwara General Stores</p>
                <ul className="vf-checks">
                  <li className="is-ok"><span>Geo-location</span><b>8 m from outlet</b><em>Pass</em></li>
                  <li className="is-bad"><span>Display elements</span><b>2 of 3 found</b><em>Fail</em></li>
                  <li><span>Program criteria</span><b>Not met</b><em>Hold</em></li>
                </ul>
                <p className="vf-result is-bad"><span>Status</span><b>Re-take requested</b></p>
              </figcaption>
            </figure>
          </div>

          <div className="vf-feed" aria-label="Example submissions on the network">
            <p className="vf-feed-label">Submissions <small>Illustrative</small></p>
            <div className="vf-feed-track">
              <ul className="vf-feed-move">
                {[...FEED, ...FEED].map(([city, kind, result, ok], i) => (
                  <li key={i} aria-hidden={i >= FEED.length || undefined}>
                    <i className={ok ? 'is-ok' : 'is-bad'} />{city} · {kind} · <b>{result}</b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}
