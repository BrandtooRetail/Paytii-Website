import { display, serif, mono } from '../counter/fonts'
import './market.css'

const ROWS = [
  {
    n: '01',
    label: 'Retail engagement',
    title: 'Bring scheme discovery closer to the retailer decision point.',
    copy: 'When retailers can see active schemes directly, execution becomes faster, clearer, and less dependent on fragmented communication.',
  },
  {
    n: '02',
    label: 'Brand efficiency',
    title: 'Move trade communication from manual to measurable.',
    copy: 'Brand teams can improve rollout control, monitor traction earlier, and build more useful feedback loops from the market.',
  },
  {
    n: '03',
    label: 'Expansion path',
    title: 'Create a better GT entry route for emerging brands.',
    copy: 'D2C and challenger brands can use digital trade distribution logic before building heavy on-ground infrastructure.',
  },
]

export default function MarketSection() {
  return (
    <section
      className={`mk ${display.variable} ${serif.variable} ${mono.variable}`}
      id="market"
      aria-labelledby="mk-title"
    >
      <div className="mk-inner">
        <header className="mk-head" data-reveal>
          <p className="mk-kicker">05 — Market context</p>
          <h2 id="mk-title">A massive category. <em>A more connected way to move through it.</em></h2>
          <p className="mk-lead">
            PAYTII is an enabling layer between trade schemes and trade execution, where visibility,
            participation, and measurement matter as much as spend itself.
          </p>
        </header>

        <ol className="mk-list">
          {ROWS.map((r) => (
            <li className="mk-row" key={r.n} data-reveal>
              <p className="mk-label"><b>{r.n}</b>{r.label}</p>
              <h3>{r.title}</h3>
              <p className="mk-copy">{r.copy}</p>
            </li>
          ))}
        </ol>

        <p className="mk-foot" data-reveal>
          <span>India-wide network effect</span>
          <em>Trade starts at the last mile.</em>
        </p>
      </div>
    </section>
  )
}
