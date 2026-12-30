'use client'

import { useEffect, useRef, useState } from 'react'
import './pill-nav.css'

const EMAIL = 'admin@brandtooretail.com'

function Roll({ text }) {
  return (
    <span className="pn-roll" data-text={text}>
      <span>{text}</span>
    </span>
  )
}

export default function PillNav({ links }) {
  const [open, setOpen] = useState(false)
  const [mail, setMail] = useState('idle')
  const [announce, setAnnounce] = useState('')
  const timers = useRef([])

  useEffect(() => {
    const t = timers.current
    return () => t.forEach(clearTimeout)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      window.location.href = `mailto:${EMAIL}`
      return
    }
    timers.current.forEach(clearTimeout)
    setMail('copied')
    setAnnounce('Email address copied')
    timers.current = [
      setTimeout(() => setMail('return'), 1600),
      setTimeout(() => { setMail('reset'); setAnnounce('') }, 2200),
      setTimeout(() => setMail('idle'), 2260),
    ]
  }

  const mailButton = (
    <button
      type="button"
      className="pn-mail"
      data-state={mail}
      onClick={copy}
      aria-label={`Copy email address ${EMAIL}`}
    >
      <span className="pn-mail-track" aria-hidden="true">
        <span>{EMAIL}</span>
        <span>Copy this email</span>
        <span className="pn-mail-done">
          <svg viewBox="0 0 16 16"><path d="M3 8.5 6.5 12 13 4.5" /></svg>
          Copied
        </span>
        <span>{EMAIL}</span>
      </span>
    </button>
  )

  return (
    <header className={`pill-nav${open ? ' is-open' : ''}`}>
      <div className="pn-bar">
        <a className="pn-logo" href="/" aria-label="PAYTII home">
          <img src="/assets/paytii-b.jpeg" alt="" width="34" height="34" />
        </a>

        <nav className="pn-links" aria-label="Primary navigation">
          {links.map((item) => (
            <a key={item.href} href={item.href}><Roll text={item.label} /></a>
          ))}
        </nav>

        <div className="pn-end">{mailButton}</div>

        <button
          type="button"
          className="pn-menu"
          aria-expanded={open}
          aria-controls="pn-drawer"
          onClick={() => setOpen((v) => !v)}
        >
          <Roll text={open ? 'Close' : 'Menu'} />
        </button>
      </div>

      <div className="pn-drawer" id="pn-drawer" inert={!open}>
        <div>
          <nav aria-label="Mobile navigation">
            {links.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
            ))}
          </nav>
          {mailButton}
        </div>
      </div>

      <span className="pn-sr" role="status" aria-live="polite">{announce}</span>
    </header>
  )
}
