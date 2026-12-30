'use client'

import { useState } from 'react'
import CounterScene from './CounterScene'

const chapters = [
  { role: 'Retailer', place: 'The kirana', title: 'At the shop counter', copy: 'A new tea scheme lands on your phone. Twelve packs qualify. The terms are right there, before you place an order.', action: 'See the brand side' },
  { role: 'Brand', place: 'The brand desk', title: 'At the brand desk', copy: 'Same tea. Same twelve packs. This is where your team sets the offer and chooses which shops should see it.', action: 'Follow the order' },
  { role: 'Distributor', place: 'The dispatch bay', title: 'At the dispatch bay', copy: 'The offer becomes an order. Match the requested packs to the carton and keep the shop informed as the order moves.', action: 'Back to the shop' },
]

export default function Counter() {
  const [turn, setTurn] = useState(0)
  const selected = (turn % 3 + 3) % 3
  const chapter = chapters[selected]
  function choose(index) {
    if (index !== selected) setTurn(turn + ((index - selected + 3) % 3 === 1 ? 1 : -1))
  }

  return (
    <main className="counter-edition" id="counter-top">
      <header className="ce-head">
        <a href="/" className="ce-wordmark" aria-label="PAYTII homepage"><img src="/assets/paytii-b.jpeg" alt="" /> PAYTII</a>
        <span className="ce-mono ce-mast">Field studies in Indian trade</span>
        <a className="ce-contact" href="mailto:admin@brandtooretail.com">Talk to PAYTII <span aria-hidden="true">↗</span></a>
      </header>
      <div className="ce-spread">
        <section className="ce-intro">
          <div className="ce-mono ce-eyebrow"><i /> A PAYTII field study <b>/</b> No. 001</div>
          <h1>Both sides<br />of the <em>counter.</em></h1>
          <p>Every trade offer has a life beyond the brand desk. Follow one through a shopkeeper’s phone, back to its source, and out for dispatch.</p>
          <button type="button" className="ce-turn" onClick={() => setTurn(turn + 1)}><span className="ce-turn-icon" aria-hidden="true">⟳</span> Turn the counter <span aria-hidden="true">→</span></button>
          <div className="ce-colophon ce-mono">An interactive story <b>/</b> Three perspectives</div>
        </section>
        <section className="ce-exhibit" aria-label="Interactive counter">
          <div className="ce-plate">
            <div className="ce-plate-head ce-mono"><span><i /> Counter studies</span><span>Fig. 0{selected + 1} / 03</span></div>
            <div className="ce-stage" aria-hidden="true">
              <div className="ce-carousel" style={{ '--rotation': `${-turn * 120}deg` }}>
                {chapters.map((item, i) => <div key={item.role} className={`ce-face ${i === selected ? 'current' : ''}`} style={{ '--angle': `${i * 120}deg` }}><CounterScene index={i} /></div>)}
              </div>
              <div className="ce-ticket"><span>SCHEME Nº 012</span><strong>12 PACKS</strong><i /></div>
            </div>
            <div className="ce-plate-foot ce-mono"><span>Plate 01 — CTC tea</span><span>Illustrative scheme</span></div>
          </div>
          <div className="ce-controls" role="group" aria-label="Choose a perspective">
            {chapters.map((item, i) => <button key={item.role} type="button" aria-pressed={selected === i} onClick={() => choose(i)}><small>0{i + 1}</small> {item.role}</button>)}
          </div>
          <div className="ce-description" aria-live="polite" aria-atomic="true">
            <div key={selected}><span className="ce-mono">{chapter.title}</span><p>{chapter.copy}</p></div>
            <button type="button" onClick={() => setTurn(turn + 1)} aria-label={chapter.action}>→</button>
          </div>
        </section>
      </div>
      <footer className="ce-end"><div><span className="ce-mono">From brand to retail</span><h2>Find your side.</h2></div><div className="ce-paths"><a href="mailto:admin@brandtooretail.com">Bring your brand to PAYTII <span>↗</span></a><a href="/#contact">Get the retailer app <span>↗</span></a></div></footer>
    </main>
  )
}
