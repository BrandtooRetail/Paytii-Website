import { display, serif, mono } from '../counter/fonts'
import './week.css'

const DAYS = [
  {
    day: 'Mon',
    date: '05 Jan',
    step: '01',
    title: 'Brands share with purpose.',
    copy: 'Bring schemes, launches, stories and engagement into a more connected trade channel.',
    entry: (
      <>
        <p className="wk-entry-h">Scheme Nº 012 issued</p>
        <p className="wk-entry-row"><span>Buy 12 · 1 free</span><b>2,400 shops</b></p>
      </>
    ),
  },
  {
    day: 'Tue – Thu',
    date: '06 – 08 Jan',
    step: '02',
    title: 'Retailers see what matters.',
    copy: 'Help retailers discover relevant brand activity and participate with greater clarity.',
    entry: (
      <>
        <p className="wk-entry-row"><span>Seen</span><b>1,980</b></p>
        <p className="wk-entry-row"><span>Accepted</span><b>1,240</b></p>
        <p className="wk-entry-row"><span>Ordered</span><b>860</b></p>
      </>
    ),
  },
  {
    day: 'Fri',
    date: '09 Jan',
    step: '03',
    title: 'Teams learn from the market.',
    copy: 'Make execution and engagement more visible, measurable, and faster to act on.',
    entry: (
      <>
        <p className="wk-entry-h">What the week showed</p>
        <p className="wk-entry-note">Tier 2 kiranas ordered twice as often as the rest.</p>
      </>
    ),
  },
  {
    day: 'Mon',
    date: '12 Jan',
    step: 'Again',
    title: 'Then it starts again, sharper.',
    copy: 'Next week’s scheme begins with what this week taught.',
    entry: (
      <>
        <p className="wk-entry-h">Scheme Nº 013 issued</p>
        <p className="wk-entry-row"><span>Tier 2 kiranas first</span><b>1,100 shops</b></p>
      </>
    ),
    next: true,
  },
]

export default function WeekSection() {
  return (
    <section
      className={`wk ${display.variable} ${serif.variable} ${mono.variable}`}
      id="how-it-works"
      aria-labelledby="wk-title"
    >
      <div className="wk-inner">
        <header className="wk-head" data-reveal>
          <p className="wk-kicker">04 — How it works · A week in trade</p>
          <h2 id="wk-title">From brand communication <em>to action in the market.</em></h2>
          <p className="wk-lead">Make every step easier to see, easier to join, and easier to learn from.</p>
        </header>

        <ol className="wk-diary">
          {DAYS.map((d) => (
            <li className={`wk-day${d.next ? ' wk-day-next' : ''}`} key={`${d.day}-${d.date}`} data-reveal>
              <p className="wk-date"><b>{d.day}</b><span>{d.date}</span></p>
              <p className="wk-step">{d.step}</p>
              <h3>{d.title}</h3>
              <p className="wk-copy">{d.copy}</p>
              <div className="wk-entry">{d.entry}</div>
            </li>
          ))}
        </ol>

        <p className="wk-note">Dates and figures are illustrative.</p>
      </div>
    </section>
  )
}
