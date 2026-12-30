'use client'

import { useEffect, useRef, useState } from 'react'
import { FEATURES, Phone, Portal } from './screens'
import './product.css'

const APP_STORE = 'https://apps.apple.com/us/app/peti-b2r/id6762058398'
const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.manisha1211.B2R&pcampaignid=web_share'
const COMPACT = '(max-width: 860px), (max-aspect-ratio: 1/1)'

// Scales a fixed-size drawing down to whatever room its box has.
function Fit({ w, h, children }) {
  const box = useRef(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = box.current
    const measure = () => {
      const r = el.getBoundingClientRect()
      if (r.width && r.height) setScale(Math.min(1, r.width / w, r.height / h))
    }
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    measure()
    return () => ro.disconnect()
  }, [w, h])

  return (
    <div className="pd-fit" ref={box}>
      <div className="pd-fit-in" style={{ width: w, height: h, transform: `scale(${scale})` }}>{children}</div>
    </div>
  )
}

export default function ProductSpread({ fontClassName }) {
  const section = useRef(null)
  const list = useRef(null)
  const [active, setActive] = useState(0)
  const [pinned, setPinned] = useState(false)
  const [compact, setCompact] = useState(false)
  const [view, setView] = useState('shop')

  useEffect(() => {
    const mq = window.matchMedia(COMPACT)
    let raf = 0

    const read = () => {
      raf = 0
      const rect = section.current.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0
      setActive(Math.min(FEATURES.length - 1, Math.floor(p * FEATURES.length)))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read) }
    const onMedia = () => {
      setCompact(mq.matches)
      onScroll()
    }

    setPinned(true)
    onMedia()
    window.addEventListener('scroll', onScroll, { passive: true })
    mq.addEventListener('change', onMedia)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      mq.removeEventListener('change', onMedia)
    }
  }, [])

  // Keep the active chip in view when the index is a horizontal row.
  useEffect(() => {
    const ol = list.current
    if (!compact || !ol) return
    const li = ol.children[active]
    if (li) ol.scrollTo({ left: li.offsetLeft - 20, behavior: 'smooth' })
  }, [active, compact])

  function choose(i) {
    if (!pinned) {
      setActive(i)
      return
    }
    const el = section.current
    const total = el.offsetHeight - window.innerHeight
    const top = window.scrollY + el.getBoundingClientRect().top + ((i + 0.5) / FEATURES.length) * total
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
  }

  const f = FEATURES[active]
  const shows = (side) => !compact || view === side

  return (
    <section
      className={`pd ${fontClassName}${pinned ? ' is-pinned' : ''}${compact ? ' is-compact' : ''}`}
      id="product"
      ref={section}
      aria-labelledby="pd-title"
      style={{ '--steps': FEATURES.length }}
    >
      <div className="pd-stage">
        <div className="pd-col pd-index">
          <p className="pd-kicker">02 — The product</p>
          <h2 id="pd-title">One desk.<br />One app.<br /><em>Every move in trade.</em></h2>
          <ol className="pd-list" ref={list} aria-label="PAYTII features">
            {FEATURES.map((item, i) => (
              <li key={item.id}>
                <button type="button" aria-pressed={i === active} onClick={() => choose(i)}>
                  <span className="pd-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="pd-name">{item.name}</span>
                </button>
              </li>
            ))}
          </ol>
          {compact && (
            <div className="pd-switch" role="group" aria-label="Show screen">
              <button type="button" aria-pressed={view === 'shop'} onClick={() => setView('shop')}>Retailer app</button>
              <button type="button" aria-pressed={view === 'desk'} onClick={() => setView('desk')}>Brand portal</button>
            </div>
          )}
          <p className="pd-note">Screens show illustrative data.</p>
        </div>

        <div className="pd-col pd-desk" hidden={!shows('desk')}>
          <p className="pd-label"><b>For brands</b> Web portal</p>
          <h3 className="pd-cap" key={`b-${active}`} aria-live="polite">{f.brand}</h3>
          <Fit w={compact ? 448 : 560} h={410}><Portal active={active} /></Fit>
          <div className="pd-foot">
            <a className="pd-cta" href="#contact">Bring your brand to PAYTII <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div className="pd-col pd-shop" hidden={!shows('shop')}>
          <p className="pd-label"><b>For retailers</b> Mobile app</p>
          <h3 className="pd-cap" key={`r-${active}`} aria-live="polite">{f.retail}</h3>
          <Fit w={272} h={compact ? 470 : 560}><Phone active={active} /></Fit>
          <div className="pd-foot pd-stores">
            <a href={APP_STORE} target="_blank" rel="noopener noreferrer">App Store <span aria-hidden="true">↗</span></a>
            <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer">Google Play <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  )
}
