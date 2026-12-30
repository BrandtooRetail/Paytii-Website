import './globals.css'
import './palette.css'
import { Inter } from 'next/font/google'
import CookieConsent from './components/CookieConsent'
import SiteShell from './components/SiteShell'
import { display, serif, mono } from './components/counter/fonts'
import './components/chrome.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-nav', display: 'swap' })

// Mirrors SiteShell's theme logic; runs before first paint to avoid a dark→light flash.
const themeScript = `(function(){try{var t=localStorage.getItem('paytii_theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){}})()`

export const metadata = {
  title: 'PAYTII — The Operating System for Trade',
  description: "PAYTII connects brands with retailers through a trade communication and engagement platform built for India's general trade ecosystem.",
  icons: {
    icon: '/assets/paytii-b.jpeg',
    apple: '/assets/paytii-b.jpeg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${inter.variable} ${display.variable} ${serif.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
        <CookieConsent />
      </body>
    </html>
  )
}
