"use client"

import { useEffect, useState } from 'react'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem('paytii_cookie_consent')
      if (!stored) setVisible(true)
    } catch (e) {
      setVisible(true)
    }
  }, [])

  const remember = (choice: 'accepted' | 'dismissed') => {
    try { localStorage.setItem('paytii_cookie_consent', choice) } catch (e) {}
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="cookie-consent" role="region" aria-label="Cookie notice">
      <div className="cookie-consent-copy">
        <strong>We use cookies</strong>
        <p>By using PAYTII you agree to our use of cookies. See our <a href="/cookie-policy">Cookie Policy</a> for details.</p>
      </div>

      <div className="cookie-consent-actions">
        <button type="button" onClick={() => remember('accepted')} className="cookie-accept">Accept</button>
        <button type="button" onClick={() => remember('dismissed')} className="cookie-dismiss">Dismiss</button>
      </div>
    </div>
  )
}
