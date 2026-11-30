import { useState } from 'react';
import { ChevronLeft, Calendar, Siren, LayoutGrid, HelpCircle, Compass, BarChart3, Layers, Sparkles, Activity, Users } from 'lucide-react';

const NAV = [['Summary', LayoutGrid], ['Why / Causal', HelpCircle], ['Geographic', Compass], ['Metrics', BarChart3], ['Dimensions', Layers]];
const SIGNALS = [
  { id: 'SIG-019', name: 'High-Value Aging', text: '16 findings, ₹2.55 Cr impact — top SKU 155231-18K-Q12-IGI aging 106 days vs baseline', n: 16, cr: 2.55 },
  { id: 'SIG-016', name: 'Slow-Moving Stock', text: '33 findings, ₹1.10 Cr impact — SKU-to-demand mismatch locking ₹3.65 Cr across 49 pieces', n: 33, cr: 1.1 },
  { id: 'SIG-011', name: 'Making-Charges Drift', text: 'CHAIN category down 20% (₹759.72/gm baseline), bleeding ₹719 L margin discipline', n: 1, cr: 7.19 },
];
const SEC = {
  'Why / Causal': ['Causal chain', ['Weakening demand in core categories', 'Procurement continued at prior run-rate', 'Aging inventory crosses 106 days', 'Margins erode via making-charges drift']],
  Geographic: ['Geographic spread', ['Mumbai: 14 scopes', 'Bangalore: 9 scopes', 'Hyderabad: 7 scopes', 'Chennai: 6 scopes']],
  Metrics: ['Key metrics', ['Aging days: 106 (baseline 90)', 'Impact: ₹3.65 Cr locked', 'Pieces affected: 49', 'Margin drift: -20%']],
  Dimensions: ['Dimensions', ['SKU', 'PRODUCT_CATEGORY', 'VENDOR', 'REGION']],
};
const card = { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 16, boxSizing: 'border-box' };

export default function RootCauseAnalysisPreview() {
  const [tab, setTab] = useState('Summary');
  const [status, setStatus] = useState('DISMISSED');
  const [sel, setSel] = useState(null);
  const [war, setWar] = useState(false);
  const pri = SIGNALS.find((s) => s.id === sel);
  const sec = SEC[tab];
  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#f6f6f6', padding: 16, boxSizing: 'border-box', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <button style={{ border: 0, background: 'none', color: '#9ca3af', fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', marginTop: 8 }}><ChevronLeft size={13} />Back</button>
        <div style={{ flex: 1, minWidth: 240 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 19, fontWeight: 700, color: '#374151' }}>Inventory Demand Mismatch Drift</span>
            <span style={{ fontSize: 9, fontWeight: 600, color: '#15803d', border: '1px solid #4ade80', background: '#f0fdf4', borderRadius: 7, padding: '3px 8px' }}>Inventory Demand Mismatch</span>
            <span style={{ fontSize: 9, color: '#b45309', background: '#fef3e2', borderRadius: 7, padding: '3px 8px' }}>● HIGH</span>
            <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ fontSize: 9, color: '#6b7280', border: '1px solid #d1d5db', background: '#fff', borderRadius: 7, padding: '3px 6px' }}>
              {['OPEN', 'INVESTIGATING', 'RESOLVED', 'DISMISSED'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div style={{ fontSize: 10, color: '#6b7280', marginTop: 5, display: 'flex', alignItems: 'center', gap: 5 }}><Calendar size={11} />15 Dec 2025 → 09 Mar 2026 · Owner UNASSIGNED</div>
        </div>
      </div>
      <button onClick={() => setWar(!war)} style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 600, color: '#dc2626', background: war ? '#fecaca' : '#fef2f2', border: '1px solid #fecaca', borderRadius: 999, padding: '7px 14px', cursor: 'pointer' }}>
        <Siren size={13} />{war ? 'War Room opened' : 'Resolve in War Room'}
      </button>
      <div style={{ borderTop: '1px solid #e5e7eb', margin: '14px 0' }} />
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div style={{ ...card, width: 170, padding: 12, flexShrink: 0 }}>
          <div style={{ fontSize: 9, letterSpacing: '0.08em', fontWeight: 700, color: '#6b7280', margin: '4px 4px 8px' }}>ON THIS PAGE</div>
          {NAV.map(([n, Icon]) => (
            <button key={n} onClick={() => setTab(n)} style={{ display: 'flex', width: '100%', alignItems: 'center', gap: 8, border: 0, cursor: 'pointer', fontSize: 11, padding: '8px 9px', borderRadius: 9, marginBottom: 3, textAlign: 'left',
              background: tab === n ? 'linear-gradient(90deg,#df8a2a,#f5d37a)' : 'transparent', color: tab === n ? '#fff' : '#9ca3af', fontWeight: tab === n ? 600 : 400 }}><Icon size={13} />{n}</button>
          ))}
          <div style={{ borderTop: '1px solid #e5e7eb', margin: '10px 0' }} />
          <div style={{ fontSize: 9, color: '#6b7280', display: 'flex', gap: 5, lineHeight: 1.5 }}><Sparkles size={11} color="#f59e0b" style={{ flexShrink: 0, marginTop: 2 }} />Drag any card into the AI panel to inspect &amp; chat about it.</div>
        </div>
        <div style={{ flex: 1, minWidth: 260 }}>
          {tab === 'Summary' ? (<>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
              {[[Activity, 'Findings', pri ? pri.n : 50, pri ? pri.id : '3 distinct signals'], [Users, 'Affected Scopes', pri ? Math.ceil(pri.n * 0.72) : 36, 'SKU · PRODUCT_CATEGORY']].map(([Icon, l, v, s]) => (
                <div key={l} style={{ ...card, padding: 14 }}>
                  <div style={{ width: 30, height: 30, background: '#f4f4f4', borderRadius: 8, display: 'grid', placeItems: 'center', color: '#6b7280' }}><Icon size={15} /></div>
                  <div style={{ fontSize: 10, letterSpacing: '0.06em', color: '#6b7280', textTransform: 'uppercase', marginTop: 10 }}>{l}</div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: '#374151' }}>{v}</div>
                  <div style={{ fontSize: 10, color: '#6b7280' }}>{s}</div>
                </div>))}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#374151', marginBottom: 10 }}>Why this was surfaced</div>
            <div style={{ ...card, padding: 16 }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.08em', color: '#3b82f6' }}>WHY</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#374151', margin: '4px 0 10px', lineHeight: 1.5 }}>Procurement lag against weakening demand; aging inventory now 106 days (16-day variance) while margins erode.</div>
              {SIGNALS.map((s) => (
                <div key={s.id} onClick={() => setSel(sel === s.id ? null : s.id)} style={{ display: 'flex', gap: 8, fontSize: 11, lineHeight: 1.5, color: '#4b5563', padding: '6px 8px', margin: '2px -8px', borderRadius: 8, cursor: 'pointer', background: sel === s.id ? '#fff6ea' : 'transparent' }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f59e0b', marginTop: 6, flexShrink: 0 }} />
                  <span><b style={{ fontWeight: 500 }}>{s.id} {s.name}:</b> {s.text}</span>
                </div>))}
            </div>
          </>) : (
            <div style={{ ...card, padding: 16 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#374151', marginBottom: 10 }}>{sec[0]}</div>
              {sec[1].map((t, i) => <div key={t} style={{ display: 'flex', gap: 8, fontSize: 11, color: '#4b5563', padding: '7px 0', borderTop: i ? '1px solid #f3f4f6' : 0 }}><span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f59e0b', marginTop: 5 }} />{t}</div>)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
