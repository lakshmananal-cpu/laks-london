const stats = [
  { value: '25+', label: 'years in financial services technology' },
  { value: '$8m+', label: 'annual engagement revenue led' },
  { value: '70+', label: 'consultants led on one account' },
  { value: '$0→$5m', label: 'Tier 1 bank account grown in three years' },
]

const highlights = [
  'Led engagements for global investment banks, owning P&L, pricing, MSAs, SOWs and margins.',
  'Grew a Tier 1 bank relationship from a new MSA to about $5m in annual revenue within three years.',
  'Hands-on depth in cross-asset reference data, client onboarding, transaction reporting across 18 jurisdictions, and derivatives clearing.',
  'Architected a reference data utility backed by three global investment banks.',
  'Builds with AI: Atlas, a portfolio of 36 agentic platforms for financial services, and Skillopedia.',
]

const experience = [
  { years: '2015–2026', org: 'Genpact (Headstrong Capital Markets)', role: 'VP and Engagement Manager' },
  { years: '2009–2015', org: 'SmartStream', role: 'Managing Consultant, Reference Data Utility' },
  { years: '2009', org: 'Oracle', role: 'Programme Manager' },
  { years: '2006–2009', org: 'Capco', role: 'Consultant / Project Manager' },
  { years: '2001–2006', org: 'GE Energy', role: 'Project Manager' },
]

const education = [
  { what: 'Data Strategy for Leaders', where: 'Imperial College Business School', year: '2025' },
  { what: 'Executive MBA', where: 'Bayes (Cass) Business School, London', year: '2015' },
  { what: 'PGDIT', where: 'IIIT Bangalore', year: '2001' },
  { what: 'B.Tech', where: 'NIT Calicut', year: '1999' },
]

export default function Profile() {
  return (
    <div className="alt-bg">
      <div className="wrap" id="profile">
        <div className="sec-label">Profile</div>
        <h2 className="sec-title">Capital markets technology and client leadership.</h2>

        <div className="pf-stats">
          {stats.map((s) => (
            <div className="pf-stat" key={s.label}>
              <span className="pf-stat-value">{s.value}</span>
              <span className="pf-stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <ul className="pf-highlights">
          {highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <div className="pf-cols">
          <div>
            <p className="themes-label">Experience</p>
            <div className="pf-list">
              {experience.map((e) => (
                <div className="pf-row" key={e.org}>
                  <span className="pf-years">{e.years}</span>
                  <span><strong>{e.org}</strong> · {e.role}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="themes-label">Education</p>
            <div className="pf-list">
              {education.map((e) => (
                <div className="pf-row" key={e.what}>
                  <span className="pf-years">{e.year}</span>
                  <span><strong>{e.what}</strong> · {e.where}</span>
                </div>
              ))}
            </div>
            <p className="themes-label" style={{ marginTop: 28 }}>Also</p>
            <div className="pf-list">
              <div className="pf-row"><span className="pf-years">Member</span><span><strong>Forbes Technology Council</strong></span></div>
              <div className="pf-row"><span className="pf-years">Certified</span><span>AWS · PMP · Six Sigma</span></div>
            </div>
          </div>
        </div>

        <p className="pf-expertise">
          <span className="themes-label" style={{ display: 'block', marginBottom: 8 }}>Expertise</span>
          Capital Markets · Reference Data (Instruments, Parties) · Transaction Reporting · Client Onboarding · Technology Programme Management &amp; Delivery · Account Governance &amp; Growth · Agentic AI
        </p>
      </div>
    </div>
  )
}
