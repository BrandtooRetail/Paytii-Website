'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import PillNav from './PillNav'

const navigation = [
  { label: 'Product', href: '/#product' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Market', href: '/#market' },
  { label: 'Insights', href: '/#trade-discussions' },
]

function ThemeIcon({ theme }) {
  return theme === 'dark' ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13Z" />
    </svg>
  )
}

export default function SiteShell({ children }) {
  const pathname = usePathname()
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    let nextTheme
    try {
      nextTheme = localStorage.getItem('paytii_theme')
    } catch (error) {
      console.warn('Could not read the saved theme preference.', error)
    }

    if (nextTheme !== 'light' && nextTheme !== 'dark') {
      nextTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }

    setTheme(nextTheme)
    document.documentElement.setAttribute('data-theme', nextTheme)
  }, [])

  useEffect(() => {
    const revealItems = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    )

    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [pathname])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    document.documentElement.setAttribute('data-theme', nextTheme)
    try {
      localStorage.setItem('paytii_theme', nextTheme)
    } catch (error) {
      console.warn('Could not save the theme preference.', error)
    }
  }

  if (pathname?.startsWith('/studio') || pathname === '/preview/counter') return children

  return (
    <>
      <PillNav links={navigation} />
      {pathname !== '/' && <div className="nav-spacer" aria-hidden="true" />}

      {children}

      <footer className="sf">
        <div className="sf-in">
          <div className="sf-top">
            <div className="sf-brand">
              <a className="sf-logo" href="/" aria-label="PAYTII home">
                <img src="/assets/paytii-b.jpeg" alt="" width="40" height="40" />
                <span>The Operating System for Trade</span>
              </a>
              <p>Bringing brands and retailers closer to the moments that move trade forward.</p>
            </div>

            <nav className="sf-col" aria-label="Explore">
              <p>Explore</p>
              <a href="/#product">The platform</a>
              <a href="/#how-it-works">How it works</a>
              <a href="/#market">Market</a>
              <a href="/trade-discussions">Trade discussions</a>
            </nav>

            <nav className="sf-col" aria-label="Get PAYTII">
              <p>Get PAYTII</p>
              <a href="https://apps.apple.com/us/app/peti-b2r/id6762058398" target="_blank" rel="noopener noreferrer">App Store <span aria-hidden="true">↗</span></a>
              <a href="https://play.google.com/store/apps/details?id=com.manisha1211.B2R&pcampaignid=web_share" target="_blank" rel="noopener noreferrer">Google Play <span aria-hidden="true">↗</span></a>
              <a href="mailto:admin@brandtooretail.com">Contact the team</a>
            </nav>

            <nav className="sf-col" aria-label="Information">
              <p>Information</p>
              <a href="/privacy-policy">Privacy policy</a>
              <a href="/cookie-policy">Cookie policy</a>
              <a href="/terms">Terms &amp; conditions</a>
            </nav>
          </div>

          <p className="sf-mark" aria-hidden="true">PAYTII</p>

          <div className="sf-bottom">
            <span>© 2026 PAYTII. All rights reserved.</span>
            <span>Built for modern trade execution in India.</span>
            <button
              className="sf-theme"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              <ThemeIcon theme={theme} />
            </button>
          </div>
        </div>
      </footer>
    </>
  )
}
