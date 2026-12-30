import { display, serif, mono } from '../counter/fonts'
import './contact.css'

const EMAIL = 'admin@brandtooretail.com'
const PHONE = '+91 9392555686'
const APP_STORE = 'https://apps.apple.com/us/app/peti-b2r/id6762058398'
const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.manisha1211.B2R&pcampaignid=web_share'

export default function ContactSection() {
  return (
    <section
      className={`ct ${display.variable} ${serif.variable} ${mono.variable}`}
      id="contact"
      aria-labelledby="ct-title"
    >
      <header className="ct-head">
        <div className="ct-head-in" data-reveal>
          <p className="ct-kicker">07 — Let&apos;s move trade forward</p>
          <h2 id="ct-title">Ready to modernise trade communication <em>with PAYTII?</em></h2>
          <p className="ct-lead">
            For brand partnerships, investor conversations, pilot programs, or retailer onboarding, let&apos;s start a
            conversation.
          </p>
        </div>
      </header>

      <div className="ct-split">
        <div className="ct-side ct-desk">
          <div className="ct-side-in" data-reveal>
            <p className="ct-label"><b>01</b> Brands, partners &amp; investors</p>
            <a className="ct-cta" href={`mailto:${EMAIL}`}>Start a conversation <span aria-hidden="true">↗</span></a>
            <dl className="ct-lines">
              <div>
                <dt>Email</dt>
                <dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
              </div>
              <div>
                <dt>Call us</dt>
                <dd><a href="tel:+919392555686">{PHONE}</a></dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="ct-side ct-counter">
          <div className="ct-side-in" data-reveal>
            <p className="ct-label"><b>02</b> Retailers</p>
            <p className="ct-big">Get the PAYTII app <em>at your counter.</em></p>
            <div className="ct-stores">
              <a href={APP_STORE} target="_blank" rel="noopener noreferrer">App Store <span aria-hidden="true">↗</span></a>
              <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer">Google Play <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
