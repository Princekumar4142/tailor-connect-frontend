import { Link } from 'react-router-dom';

const REVENUE_STREAMS = [
  { stream: 'Commissions (15% avg)', monthly: '₹75,000', basis: '₹5 lakh gross orders', pct: 51.7, color: '#1E3A8A' },
  { stream: 'Fabric Sourcing Sales', monthly: '₹30,000', basis: 'Direct mill margins', pct: 20.7, color: '#B68638' },
  { stream: 'Corporate Uniform Orders', monthly: '₹25,000', basis: 'B2B institutional contracts', pct: 17.2, color: '#A83B20' },
  { stream: 'Advertising & Local Listing', monthly: '₹15,000', basis: 'Featured workshop badges', pct: 10.3, color: '#2563EB' },
];

const TAILOR_CHALLENGES = [
  { label: 'Irregular Customer Flow (Off-season dip)', pct: 50, color: 'var(--thread)', solution: 'Year-round orders via ThreadCraft customer matching' },
  { label: 'Pricing Transparency & Undervaluing', pct: 25, color: 'var(--brass)', solution: 'Standardized baseline rates & digital estimates' },
  { label: 'Peak Season Labor Shortages', pct: 15, color: 'var(--navy)', solution: 'Load-balancing across 50+ network tailors' },
  { label: 'Lack of Marketing & Online Presence', pct: 10, color: 'var(--ink-secondary)', solution: 'Verified digital storefronts & Google presence' },
];

export default function MarketInsights() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ maxWidth: 760, marginBottom: 40 }}>
          <div className="eyebrow">Slides 6, 7 &amp; 8 &bull; Market Research &amp; Monetization</div>
          <h1 style={{ fontSize: 'clamp(28px, 3.8vw, 42px)', marginTop: 8, marginBottom: 12 }}>
            Industry Market Size &amp; Business Model
          </h1>
          <p style={{ color: 'var(--ink-secondary)', fontSize: 16, lineHeight: 1.6 }}>
            Empirical data from our local field survey and Hindustan Times tailoring industry reports detailing India's ₹42,400 Crore custom stitching economy and ThreadCraft's 4-pillar monetization breakdown.
          </p>
        </div>

        {/* SLIDE 7: MARKET SIZE IN INDIA */}
        <div className="card" style={{ padding: 32, marginBottom: 36, border: '1.5px solid var(--border)' }}>
          <div className="eyebrow">Slide 7 &bull; Size of the Tailoring Market</div>
          <h2 style={{ fontSize: 24, marginBottom: 14 }}>The Indian Tailoring Market Opportunity</h2>

          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: 15.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                According to <strong>Hindustan Times</strong>, the Indian tailoring market was estimated at <strong>INR 27,000 crore (~USD 3.6 billion)</strong> as of 2021, growing at an annual compounded rate of 12%.
              </p>
              <p style={{ fontSize: 15.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                Assuming this steady growth rate, the market size in 2025 is approximately <strong>INR 42,400 crore (~USD 5.6 billion)</strong>.
              </p>

              <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
                <div style={{ background: 'var(--bg-subtle)', padding: '14px 20px', borderRadius: 8, border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)' }}>2021 BASELINE</div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--ink)' }}>₹27,000 Cr</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>USD 3.6 Billion</div>
                </div>

                <div style={{ background: 'var(--brass-light)', padding: '14px 20px', borderRadius: 8, border: '1.5px solid var(--brass-border)' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--brass-dark)' }}>2025 PROJECTION (12% CAGR)</div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--thread)' }}>₹42,400 Cr</div>
                  <div style={{ fontSize: 12, color: 'var(--brass-dark)' }}>USD 5.6 Billion</div>
                </div>
              </div>
            </div>

            {/* Visual Growth Comparison Bar */}
            <div style={{ background: 'var(--bg)', padding: 24, borderRadius: 12, border: '1px solid var(--border)' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)', marginBottom: 14 }}>
                Market Size Growth (2021 vs 2025)
              </div>

              <div style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                  <span>2021: ₹27,000 Cr (38.9%)</span>
                  <span style={{ fontWeight: 700 }}>$3.6B</span>
                </div>
                <div style={{ height: 20, background: '#E2E8F0', borderRadius: 10, overflow: 'hidden' }}>
                  <div style={{ width: '63.7%', height: '100%', background: '#60A5FA' }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                  <span>2025: ₹42,400 Cr (61.1% increase)</span>
                  <span style={{ fontWeight: 700, color: 'var(--thread)' }}>$5.6B</span>
                </div>
                <div style={{ height: 20, background: '#E2E8F0', borderRadius: 10, overflow: 'hidden' }}>
                  <div style={{ width: '100%', height: '100%', background: 'var(--brass)' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SLIDE 6: MONETIZATION BREAKDOWN */}
        <div className="card" style={{ padding: 32, marginBottom: 36, border: '1.5px solid var(--border)' }}>
          <div className="eyebrow">Slide 6 &bull; Financial Projections</div>
          <h2 style={{ fontSize: 24, marginBottom: 6 }}>Monetization Breakdown</h2>
          <div style={{ fontSize: 14, color: 'var(--ink-muted)', marginBottom: 24 }}>
            1st month forecast after listing <strong>50 Tailors</strong> on the ThreadCraft platform:
          </div>

          <div className="grid-2">
            {/* Table */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ background: 'var(--bg-subtle)', borderBottom: '2px solid var(--border)' }}>
                    <th style={{ textAlign: 'left', padding: '12px 14px' }}>Revenue Stream</th>
                    <th style={{ textAlign: 'right', padding: '12px 14px' }}>Monthly Earnings</th>
                    <th style={{ textAlign: 'right', padding: '12px 14px' }}>Share %</th>
                  </tr>
                </thead>
                <tbody>
                  {REVENUE_STREAMS.map((s, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '12px 14px' }}>
                        <div style={{ fontWeight: 600, color: 'var(--ink)' }}>{s.stream}</div>
                        <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{s.basis}</div>
                      </td>
                      <td style={{ textAlign: 'right', padding: '12px 14px', fontWeight: 700, color: 'var(--ink)' }}>
                        {s.monthly}
                      </td>
                      <td style={{ textAlign: 'right', padding: '12px 14px', fontWeight: 700, color: 'var(--thread)' }}>
                        {s.pct}%
                      </td>
                    </tr>
                  ))}
                  <tr style={{ background: 'var(--brass-light)', fontWeight: 700, fontSize: 15 }}>
                    <td style={{ padding: '14px' }}>Total Monthly Earnings</td>
                    <td style={{ textAlign: 'right', padding: '14px', color: 'var(--thread)' }}>₹1,45,000</td>
                    <td style={{ textAlign: 'right', padding: '14px' }}>100%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Visual Breakdown Bar Chart */}
            <div style={{ background: 'var(--bg)', padding: 24, borderRadius: 12, border: '1px solid var(--border)' }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Revenue Mix Distribution:</div>

              {/* Progress stack */}
              <div style={{ height: 28, borderRadius: 6, display: 'flex', overflow: 'hidden', marginBottom: 20 }}>
                {REVENUE_STREAMS.map((s, i) => (
                  <div
                    key={i}
                    title={`${s.stream}: ${s.pct}%`}
                    style={{ width: `${s.pct}%`, height: '100%', backgroundColor: s.color }}
                  />
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
                {REVENUE_STREAMS.map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: s.color }} />
                      <span>{s.stream}</span>
                    </div>
                    <strong>{s.pct}% ({s.monthly})</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* SLIDE 8: LOCAL MARKET SURVEY */}
        <div className="card" style={{ padding: 32, border: '1.5px solid var(--border)' }}>
          <div className="eyebrow">Slide 8 &bull; Field Survey Analysis</div>
          <h2 style={{ fontSize: 24, marginBottom: 8 }}>Local Market Survey (100 Sample Respondents)</h2>
          <p style={{ color: 'var(--ink-secondary)', fontSize: 15, marginBottom: 24 }}>
            Conducted directly in regional markets to understand customer demand and identify tailor pain points.
          </p>

          <div className="grid-2">
            {/* Finding 1: Customer Preference */}
            <div style={{ background: 'var(--bg)', padding: 24, borderRadius: 12, border: '1px solid var(--border)' }}>
              <h3 style={{ fontSize: 17, marginBottom: 14 }}>1. Customer Preferences (Demand)</h3>
              <div style={{ display: 'flex', gap: 20, alignItems: 'center', marginBottom: 18 }}>
                <div style={{ flex: 1, textAlign: 'center', padding: 16, background: '#FFFFFF', borderRadius: 8, border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--ink-muted)' }}>60%</div>
                  <div style={{ fontSize: 13, color: 'var(--ink-secondary)', marginTop: 4 }}>Ready-Made Clothes</div>
                </div>

                <div style={{ flex: 1, textAlign: 'center', padding: 16, background: 'var(--brass-light)', borderRadius: 8, border: '1.5px solid var(--brass-border)' }}>
                  <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--thread)' }}>40%</div>
                  <div style={{ fontSize: 13, color: 'var(--ink)', fontWeight: 700, marginTop: 4 }}>Tailor-Made Clothing</div>
                </div>
              </div>
              <p style={{ fontSize: 13, color: 'var(--ink-muted)', margin: 0, lineHeight: 1.5 }}>
                Key insight: 40% of consumers demand personalized fit, ethnic silhouettes, and fabric choice that ready-made brands cannot satisfy.
              </p>
            </div>

            {/* Finding 2: Tailor Challenges */}
            <div style={{ background: 'var(--bg)', padding: 24, borderRadius: 12, border: '1px solid var(--border)' }}>
              <h3 style={{ fontSize: 17, marginBottom: 14 }}>2. Tailor Challenges Solved by ThreadCraft</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {TAILOR_CHALLENGES.map((c, i) => (
                  <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                      <strong style={{ color: 'var(--ink)' }}>{c.label}</strong>
                      <span style={{ fontWeight: 700, color: c.color }}>{c.pct}%</span>
                    </div>
                    <div style={{ height: 8, background: '#E2E8F0', borderRadius: 4, overflow: 'hidden', marginBottom: 4 }}>
                      <div style={{ width: `${c.pct * 1.8}%`, height: '100%', backgroundColor: c.color }} />
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                      💡 ThreadCraft: {c.solution}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Action button */}
        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <Link to="/corporate" className="btn btn-primary btn-lg" style={{ marginRight: 12 }}>
            Explore Corporate Bulk Solutions &rarr;
          </Link>
          <Link to="/tailors" className="btn btn-outline btn-lg">
            Browse Registered Tailors ✂️
          </Link>
        </div>
      </div>
    </div>
  );
}
