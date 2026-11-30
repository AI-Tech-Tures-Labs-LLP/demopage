import { useState } from 'react';
import { AlertCircle, Target, ChevronDown } from 'lucide-react';

const ORANGE = '#f59a2c';

const DRIVERS = [
  { text: 'HNT-019 in TER-019 experiencing systematic stockout conditions across product catalogue.', dim: 'hunter_id', pct: '~100%', detail: 'Stockouts on 27 transactions were all routed to HNT-019. Recommended action: rebalance inventory allocation and notify the hunter.' },
  { text: 'Pricing misalignment with North region customer expectations causing order rejections.', dim: 'causal_chain', pct: '~0%', detail: 'Price comparison against North region peers shows a 4% premium. Contribution to variance is negligible.' },
  { text: 'Delivery commitment failures in North logistics network deteriorating customer confidence.', dim: 'causal_chain', pct: '~0%', detail: 'Average delivery slip of 2.3 days over the period. Monitor, no direct variance contribution yet.' },
];
const AREAS = ['supply_chain', 'logistics_performance', 'sales_pipeline'];

const card = { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 18, padding: 20, marginBottom: 16 };

export default function AiInsightEnginePreview() {
  const [openIdx, setOpenIdx] = useState(0);
  const [area, setArea] = useState(null);
  const [hover, setHover] = useState(null);

  const stats = [
    { label: 'CURRENT', value: '31.58', sub: 'cancellation_rate', color: '#3a3a3a' },
    { label: 'BASELINE', value: '15.00', sub: 'expected', color: '#3a3a3a' },
    { label: 'VARIANCE', value: '+16.58 PP', sub: '110.5% vs baseline', color: '#16a34a' },
  ];

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#f5f5f5', padding: 16, boxSizing: 'border-box', fontFamily: 'Inter, system-ui, sans-serif', color: '#3a3a3a' }}>
      <div style={{ ...card, padding: 0, display: 'flex', overflow: 'hidden' }}>
        {stats.map((s, i) => (
          <div key={s.label} style={{ flex: 1, padding: '18px 20px', borderLeft: i ? '1px solid #e5e7eb' : 'none', minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', color: '#777' }}>{s.label}</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: s.color, margin: '6px 0 2px' }}>{s.value}</div>
            <div style={{ fontSize: 12, color: '#777' }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={card}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 16, marginBottom: 12 }}>
          <AlertCircle size={18} color={ORANGE} /> Why this fired
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.7, margin: '0 0 16px', color: '#555' }}>
          Cancellation rate for TER-019 has increased to 31.6% from 15.0% in Dec 15–Mar 09, 2026. HNT-019 is the primary driver across 27 transactions. Estimated impact: ₹1.72 crore revenue leakage.
        </p>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', color: '#777', marginBottom: 8 }}>AFFECTED AREAS</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {AREAS.map((a) => (
            <button key={a} onClick={() => setArea(area === a ? null : a)} style={{ fontSize: 13, fontWeight: 600, padding: '5px 14px', borderRadius: 8, cursor: 'pointer', border: `1px solid ${area === a ? ORANGE : '#e5e7eb'}`, background: area === a ? '#fff4e2' : '#f5f5f5', color: area === a ? '#b86a0a' : '#888' }}>{a}</button>
          ))}
        </div>
        {area && <div style={{ marginTop: 10, fontSize: 12, color: '#b86a0a' }}>Filtering drivers related to <b>{area}</b></div>}
      </div>

      <div style={card}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 16, marginBottom: 14 }}>
          <Target size={18} color={ORANGE} /> Suspected Drivers <span style={{ fontWeight: 400, fontSize: 13, color: '#777' }}>({DRIVERS.length})</span>
        </div>
        {DRIVERS.map((d, i) => {
          const open = openIdx === i;
          const dim = area && !((area === 'supply_chain' && i === 0) || (area === 'sales_pipeline' && i === 1) || (area === 'logistics_performance' && i === 2));
          return (
            <div key={i} onClick={() => setOpenIdx(open ? null : i)} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
              style={{ border: `1px solid ${hover === i ? ORANGE : '#e5e7eb'}`, borderRadius: 14, padding: '16px 18px', marginBottom: 12, cursor: 'pointer', opacity: dim ? 0.4 : 1, transition: 'all .15s' }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: ORANGE, color: '#fff', fontWeight: 700, display: 'grid', placeItems: 'center', flexShrink: 0 }}>{i + 1}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.4 }}>{d.text}</div>
                  <div style={{ fontSize: 13, color: '#888', marginTop: 8 }}>
                    Dimension: <code style={{ fontFamily: 'ui-monospace, monospace', fontSize: 14 }}>{d.dim}</code>
                    <span style={{ color: ORANGE, fontWeight: 600, marginLeft: 12 }}>{d.pct} of variance</span>
                  </div>
                  {open && <div style={{ marginTop: 10, fontSize: 13, color: '#555', lineHeight: 1.6, background: '#fafafa', borderRadius: 8, padding: 10 }}>{d.detail}</div>}
                </div>
                <ChevronDown size={16} color="#999" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .15s', flexShrink: 0 }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
