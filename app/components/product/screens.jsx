export const FEATURES = [
  {
    id: 'launches',
    name: 'Product launches',
    short: 'Launches',
    brand: 'Announce a launch to the shops that should stock it.',
    retail: 'Hear about new products the day they arrive.',
  },
  {
    id: 'contests',
    name: 'Quizzes & contests',
    short: 'Contests',
    brand: 'Run product quizzes and display contests.',
    retail: 'Take part between customers and earn points.',
  },
  {
    id: 'surveys',
    name: 'Surveys',
    short: 'Surveys',
    brand: 'Ask the market a question and hear back fast.',
    retail: 'Answer in a tap. Your view reaches the brand.',
  },
  {
    id: 'rewards',
    name: 'Points & rewards',
    short: 'Rewards',
    brand: 'Reward participation with points you control.',
    retail: 'Watch points build with every scheme and quiz.',
  },
  {
    id: 'insights',
    name: 'Insights',
    short: 'Insights',
    brand: 'See reach, participation and response as it happens.',
    retail: 'Every scheme, quiz and reward in one history.',
  },
  {
    id: 'schemes',
    name: 'Trade schemes',
    short: 'Schemes',
    brand: 'Publish a scheme with its terms, audience and dates.',
    retail: 'See what qualifies before placing the order.',
  },
]

function Field({ k, v }) {
  return <div className="pt-field"><span>{k}</span><b>{v}</b></div>
}

function Bar({ label, value, pct, tone }) {
  return (
    <div className="pt-bar-row">
      <span>{label}</span>
      <i><em className={tone} style={{ width: `${pct}%` }} /></i>
      <b>{value}</b>
    </div>
  )
}

const PORTAL = {
  schemes: (
    <>
      <p className="pt-h">New scheme <small>Draft · Nº 012</small></p>
      <div className="pt-grid">
        <Field k="Product" v="CTC Tea 250 g" />
        <Field k="Terms" v="Buy 12 · 1 free" />
        <Field k="Audience" v="2,400 retailers" />
        <Field k="Window" v="01 – 31 Jan" />
      </div>
      <div className="pt-chips"><span>Hyderabad</span><span>Kirana</span><span>Tier 2</span><span className="add">+ Add</span></div>
      <span className="pt-btn">Publish scheme →</span>
    </>
  ),
  launches: (
    <>
      <p className="pt-h">New launch <small>Scheduled · 24 Jan</small></p>
      <div className="pt-launch">
        <div className="pt-pack"><span>Masala<br />Chai</span><small>100 g</small></div>
        <div>
          <Field k="Message" v="Now available from your distributor." />
          <Field k="Send to" v="Shops stocking Estate Tea" />
          <Field k="Reach" v="1,860 retailers" />
        </div>
      </div>
      <span className="pt-btn">Announce launch →</span>
    </>
  ),
  contests: (
    <>
      <p className="pt-h">Product quiz <small>Week 3 · 5 questions</small></p>
      <div className="pt-q">
        <span>Q1</span>
        <p>Which pack qualifies for the January scheme?</p>
        <ul><li>CTC Tea 100 g</li><li className="on">CTC Tea 250 g</li><li>Masala Chai 100 g</li></ul>
      </div>
      <div className="pt-grid pt-grid-2">
        <Field k="Reward" v="+20 points" />
        <Field k="Display contest" v="186 photo entries" />
      </div>
    </>
  ),
  surveys: (
    <>
      <p className="pt-h">Survey results <small>1,120 responses</small></p>
      <p className="pt-ask">How fast is Masala Chai selling in your shop?</p>
      <Bar label="Fast" value="54%" pct={54} tone="amber" />
      <Bar label="Steady" value="33%" pct={33} tone="teal" />
      <Bar label="Slow" value="13%" pct={13} tone="gold" />
    </>
  ),
  rewards: (
    <>
      <p className="pt-h">Points rules <small>Active</small></p>
      <div className="pt-rules">
        <div><span>Scheme order placed</span><b>+100</b></div>
        <div><span>Display photo approved</span><b>+50</b></div>
        <div><span>Quiz completed</span><b>+20</b></div>
        <div><span>Survey answered</span><b>+10</b></div>
      </div>
      <div className="pt-grid pt-grid-2">
        <Field k="Issued this month" v="48,300 pts" />
        <Field k="Retailers earning" v="1,412" />
      </div>
    </>
  ),
  insights: (
    <>
      <p className="pt-h">Scheme Nº 012 <small>Live · day 9</small></p>
      <Bar label="Sent" value="2,400" pct={100} tone="mist" />
      <Bar label="Seen" value="1,980" pct={82} tone="teal" />
      <Bar label="Accepted" value="1,240" pct={52} tone="gold" />
      <Bar label="Ordered" value="860" pct={36} tone="amber" />
    </>
  ),
}

const PHONE = {
  schemes: (
    <>
      <p className="ph-k">New scheme · Estate Tea</p>
      <div className="ph-card">
        <p className="ph-big">Buy 12,<br /><em>get 1 free.</em></p>
        <p className="ph-meta">CTC Tea 250 g · till 31 Jan</p>
        <div className="ph-check"><i /> Your last order qualifies</div>
      </div>
      <span className="ph-btn">Order 12 packs →</span>
    </>
  ),
  launches: (
    <>
      <p className="ph-k">Just launched</p>
      <div className="ph-card ph-launch">
        <div className="pt-pack"><span>Masala<br />Chai</span><small>100 g</small></div>
        <p className="ph-title">Masala Chai 100 g</p>
        <p className="ph-meta">Available from your distributor from 24 Jan.</p>
      </div>
      <span className="ph-btn">I&apos;m interested →</span>
    </>
  ),
  contests: (
    <>
      <p className="ph-k">Quiz · Week 3 <b>+20 pts</b></p>
      <div className="ph-card">
        <p className="ph-title">Which pack qualifies for the January scheme?</p>
        <ul className="ph-opts"><li>CTC Tea 100 g</li><li className="on">CTC Tea 250 g</li><li>Masala Chai 100 g</li></ul>
      </div>
      <span className="ph-btn">Submit answer →</span>
    </>
  ),
  surveys: (
    <>
      <p className="ph-k">Quick survey · Estate Tea</p>
      <div className="ph-card">
        <p className="ph-title">How fast is Masala Chai selling in your shop?</p>
        <ul className="ph-opts ph-opts-row"><li className="on">Fast</li><li>Steady</li><li>Slow</li></ul>
      </div>
      <span className="ph-btn">Send →</span>
    </>
  ),
  rewards: (
    <>
      <p className="ph-k">Your points</p>
      <div className="ph-card">
        <p className="ph-points">1,240<small>pts</small></p>
        <ul className="ph-log">
          <li><span>Scheme order</span><b>+100</b></li>
          <li><span>Display photo</span><b>+50</b></li>
          <li><span>Quiz · Week 3</span><b>+20</b></li>
        </ul>
      </div>
    </>
  ),
  insights: (
    <>
      <p className="ph-k">Your activity</p>
      <ul className="ph-feed">
        <li><time>Today</time><span>Ordered 12 packs · Estate Tea</span></li>
        <li><time>Today</time><span>Quiz completed · +20 pts</span></li>
        <li><time>Mon</time><span>Survey answered · Masala Chai</span></li>
        <li><time>Sat</time><span>New launch seen · Masala Chai</span></li>
      </ul>
    </>
  ),
}

export function Portal({ active }) {
  return (
    <div className="pt">
      <div className="pt-top">
        <img src="/assets/paytii-b.jpeg" alt="" width="18" height="18" />
        <b>PAYTII</b><span>Brand desk</span>
        <span className="pt-user">Estate Tea Co.</span>
      </div>
      <div className="pt-body">
        <div className="pt-side">
          {FEATURES.map((f, i) => <span key={f.id} className={i === active ? 'on' : ''}>{f.short}</span>)}
        </div>
        <div className="pt-main">
          {FEATURES.map((f, i) => (
            <div key={f.id} className={`pd-layer${i === active ? ' is-on' : ''}`}>{PORTAL[f.id]}</div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Phone({ active }) {
  return (
    <div className="ph">
      <div className="ph-screen">
        <div className="ph-status"><span>9:41</span><i /></div>
        <div className="ph-head">
          <img src="/assets/paytii-b.jpeg" alt="" width="22" height="22" />
          <span><b>Sharma General Store</b><small>Secunderabad</small></span>
        </div>
        <div className="ph-main">
          {FEATURES.map((f, i) => (
            <div key={f.id} className={`pd-layer${i === active ? ' is-on' : ''}`}>{PHONE[f.id]}</div>
          ))}
        </div>
        <div className="ph-tabs"><span className="on">Home</span><span>Schemes</span><span>Points</span><span>Profile</span></div>
      </div>
    </div>
  )
}
