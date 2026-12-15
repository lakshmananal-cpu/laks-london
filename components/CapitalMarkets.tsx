const drivers = [
  {
    n: '01',
    title: 'Regulatory reporting is being rewritten',
    body:
      'The UK transaction reporting regime changes from April 2028: fewer fields, a narrower scope and FIRDS as the reference data source, while EMIR Refit reconciliation raises the bar for derivatives. The firms that come through cleanly will hold reporting rules as code, trace every critical data element from booking to report, and use AI to explain breaks in plain English, with people approving every change.',
    tags: ['UK reporting reform · Apr 2028', 'EMIR Refit', 'Basel 3.1'],
  },
  {
    n: '02',
    title: 'T+1 turns cost per trade into a data problem',
    body:
      'T+1 arrives in the UK and EU on 11 October 2027 and halves the settlement window. Allocation, confirmation, SSIs and FX funding all move to trade date. Most fails start upstream, so the fix is data: validate SSIs and LEIs at onboarding, predict likely fails from enrichment quality, and let agents propose repairs that operations approve.',
    tags: ['T+1 · Oct 2027', 'Post-trade', 'Asset servicing'],
  },
  {
    n: '03',
    title: 'Resilience is now measured in minutes',
    body:
      'DORA and the UK operational resilience and critical third-party regimes raise expectations on recovery and supplier risk. T+1 and 24/7 markets shrink the time to recover, and AI makes attacks faster. Map important business services onto the trade lifecycle, test impact tolerances against settlement cut-offs, and put AI threats such as prompt injection in the risk register.',
    tags: ['DORA', 'UK incident reporting · Mar 2027', 'Third-party risk'],
  },
  {
    n: '04',
    title: 'Market plumbing moves on-chain, gradually',
    body:
      'Tokenised money market funds and tokenised collateral are moving from pilots towards real use, and the Bank of England has consulted on CCPs accepting tokenised collateral. The near-term value is in collateral mobility and intraday liquidity. Pilots should work with existing CSD and CCP rails, and smart contracts should be tested like any other critical system.',
    tags: ['Tokenisation', 'Collateral', 'Intraday liquidity'],
  },
  {
    n: '05',
    title: 'AI agents need a management function',
    body:
      'Firms are putting AI models and agents into production faster than their controls are adapting, while model risk, DORA and EU AI Act expectations rise. Every agent needs an identity, permissions, an owner and an audit trail; its risk tier should set the level of human approval; and there must be a kill switch. Financial crime is the first big win: AI-assisted KYC and alert triage.',
    tags: ['EU AI Act · Dec 2027', 'AMLR · Jul 2027', 'Model risk'],
  },
  {
    n: '06',
    title: 'Growth comes from data, not more coverage',
    body:
      'Fee compression and commoditised research push firms to grow revenue per client, while private credit, active ETFs and fractional ownership create new products. A single client view that joins trades, RFQs and interactions is the foundation. AI-assisted pricing for illiquid bonds and RFQ triage is already live at leading dealers and venues; the differentiator is a reason and an audit trail for every automated quote.',
    tags: ['Private markets', 'AI pricing and RFQ', 'Data products'],
  },
]

const calendar = [
  { date: '1 Jan 2027', item: 'Basel 3.1 (UK)', note: 'Higher bar on risk data quality and lineage' },
  { date: '18 Mar 2027', item: 'UK operational incident reporting', note: 'One incident definition; register of material third parties' },
  { date: '10 Jul 2027', item: 'AMLR (EU)', note: 'One EU rulebook for KYC and beneficial ownership' },
  { date: '11 Oct 2027', item: 'T+1 settlement (UK and EU)', note: 'Allocation, confirmation and funding on trade date' },
  { date: '2 Dec 2027', item: 'EU AI Act high-risk rules', note: 'Inventory, controls and human oversight for high-risk AI' },
  { date: 'Late 2027', item: 'UK equity consolidated tape', note: 'One view of trading across UK venues' },
  { date: '3 Apr 2028', item: 'UK transaction reporting reform', note: 'Remap to the new field set, aligned to FIRDS' },
  { date: 'Live now', item: 'DORA and EMIR Refit', note: 'Still driving resilience and derivatives data work' },
]

export default function CapitalMarkets() {
  return (
    <div className="alt-bg">
      <div className="wrap" id="capital-markets">
        <div className="sec-label">Thought Leadership · Capital Markets</div>
        <h2 className="sec-title">Capital markets, 2027–2030: where the work is.</h2>
        <p className="sec-desc" style={{ maxWidth: '70ch' }}>
          Six forces will shape what banks, asset managers and market infrastructures spend on over the next three years. Data, technology and governed AI run through all of them. This is how I read each one, and what good looks like.
        </p>

        <div className="cm-grid">
          {drivers.map((d) => (
            <div className="topic-card" key={d.n}>
              <div className="topic-num">{d.n}</div>
              <h3>{d.title}</h3>
              <p>{d.body}</p>
              <div className="topic-tags">
                {d.tags.map((t) => (
                  <span className="pill" key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="cm-principle">
          <span className="cm-principle-label">Across all six</span>
          <p>
            Data readiness and governed AI are enablers, not separate programmes. Policy, standards, controls and named owners come before AI is scaled: governance before glamour, plumbing before prompts.
          </p>
        </div>

        <p className="themes-label" style={{ marginTop: 56 }}>Regulatory calendar 2027–2028</p>
        <div className="cm-cal">
          {calendar.map((c) => (
            <div className="cm-cal-item" key={c.item}>
              <span className="cm-cal-date">{c.date}</span>
              <span className="cm-cal-name">{c.item}</span>
              <span className="cm-cal-note">{c.note}</span>
            </div>
          ))}
        </div>

        <p style={{ marginTop: 40, fontSize: 15 }}>
          <a href="#contact" style={{ color: 'var(--navy)', borderBottom: '1px solid var(--navy)', fontWeight: 500 }}>
            Talk to me about any of these →
          </a>
        </p>
      </div>
    </div>
  )
}
