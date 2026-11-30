import { Fragment, useMemo, useState } from 'react';
import { Calendar, Filter, ChevronDown, Search, Sparkles, TrendingDown, TrendingUp } from 'lucide-react';

const KPIS = [
  { l: 'Primary Sales', v: '₹81.1Cr', d: '▼ 3.2%', bad: true, p: [6, 5, 5.5, 5.4, 5.2, 4, 3] },
  { l: 'Margin %', v: '34.8%', d: '▼ 1.4%', bad: true, p: [2, 3, 4, 5, 6, 5, 4] },
  { l: 'Discount %', v: '17.5%', d: '▼ 0.0%', bad: true, p: [4, 3, 5, 3, 5, 6, 4] },
  { l: 'DSO Days', v: '13 d', d: '▼ 1.0%', bad: false, p: [3, 5, 6, 3, 4, 5, 5] },
  { l: 'Collection %', v: '92.9%', d: '▼ 2.4%', bad: true, p: [3, 5, 4, 5, 6, 4, 4] },
  { l: 'OTD %', v: '89.7%', d: '▼ +4.6%', bad: false, p: [4, 3, 3.5, 4.5, 5, 6, 6] },
];
const ROWS = [
  { t: 'Revenue Leakage', tab: 'Revenue Leakage', sub: 'Revenue Leakage Drift', f: 140, sig: 6, ids: 'SIG-001, SIG-003, SIG-004…', sc: 88, imp: '₹12.30 Cr', iv: 123, sev: 'HIGH', s: 0.72, st: 'RESOLVED', c: '#d97706' },
  { t: 'Strategic Account Risk', tab: 'Strategic Account Risk', sub: 'Strategic Account Risk Drift', f: 62, sig: 6, ids: 'SIG-001, SIG-003, SIG-007…', sc: 53, imp: '₹5.61 Cr', iv: 56, sev: 'HIGH', s: 0.71, st: 'IN PROGRESS', c: '#dc2626' },
  { t: 'Sales Force Strain', tab: 'Inventory Demand Mismatch', sub: 'Sales Force Strain Drift', f: 65, sig: 3, ids: 'SIG-001, SIG-006, SIG-029', sc: 36, imp: '₹4.15 Cr', iv: 41, sev: 'HIGH', s: 0.72, st: 'NEW', c: '#9ca3af' },
  { t: 'Margin Governance', tab: 'Margin & Pricing Governance', sub: 'Margin & Pricing Governance Drift', f: 92, sig: 4, ids: 'SIG-006, SIG-007, SIG-011…', sc: 58, imp: '₹64.2 L', iv: 6, sev: 'HIGH', s: 0.63, st: 'NEW', c: '#dc2626' },
  { t: 'Cash Flow Crisis', tab: 'Cash Flow Crisis', sub: 'Cash Flow Crisis Drift', f: 38, sig: 5, ids: 'SIG-002, SIG-008, SIG-012…', sc: 24, imp: '₹2.10 Cr', iv: 21, sev: 'MEDIUM', s: 0.48, st: 'IN PROGRESS', c: '#2563eb' },
  { t: 'Inventory Demand', tab: 'Inventory Demand Mismatch', sub: 'Inventory Demand Mismatch Drift', f: 27, sig: 2, ids: 'SIG-009, SIG-014', sc: 17, imp: '₹0.90 Cr', iv: 9, sev: 'LOW', s: 0.31, st: 'NEW', c: '#9ca3af' },
];
const TABS = ['All', 'Revenue Leakage', 'Margin & Pricing Governance', 'Cash Flow Crisis', 'Inventory Demand Mismatch', 'Strategic Account Risk'];
const FILTERS = [['Period', 'Last 4 weeks', ['Last 4 weeks', 'Last 12 weeks']], ['Region', 'All', ['All', 'North', 'South', 'West']], ['Category', 'All', ['All', 'Gold', 'Diamond']], ['Scope', 'All', ['All', 'Retail', 'Wholesale']]];
const SEV = { HIGH: ['#fef3c7', '#b45309'], MEDIUM: ['#dbeafe', '#1d4ed8'], LOW: ['#f3f4f6', '#6b7280'] };
const accent = '#e09a2f';
const sel = { fontSize: 12, padding: '7px 10px', border: '1px solid #e5e7eb', borderRadius: 8, background: '#f3f4f6', color: '#374151' };

function Spark({ p, color }) {
  const mx = Math.max(...p), mn = Math.min(...p);
  const pts = p.map((v, i) => `${(i / (p.length - 1)) * 70},${22 - ((v - mn) / (mx - mn || 1)) * 20}`).join(' ');
  return <svg width="70" height="26"><polyline points={pts} fill="none" stroke={color} strokeWidth="1.6" /></svg>;
}

export default function AdvancedAiMonitoringPreview() {
  const [tab, setTab] = useState('All');
  const [q, setQ] = useState('');
  const [sev, setSev] = useState('All severities');
  const [stat, setStat] = useState('All statuses');
  const [sort, setSort] = useState({ k: null, dir: -1 });
  const [open, setOpen] = useState(null);
  const [flt, setFlt] = useState({ Period: 'Last 4 weeks', Region: 'All', Category: 'All', Scope: 'All' });
  const [hk, setHk] = useState(null);

  const rows = useMemo(() => {
    let r = ROWS.filter((x) => (tab === 'All' || x.tab === tab) && (sev === 'All severities' || x.sev === sev) && (stat === 'All statuses' || x.st === stat)
      && (x.t + x.sub + x.ids).toLowerCase().includes(q.toLowerCase()));
    if (sort.k) r = [...r].sort((a, b) => (a[sort.k] - b[sort.k]) * sort.dir);
    return r;
  }, [tab, q, sev, stat, sort]);
  const count = (t) => (t === 'All' ? ROWS.length : ROWS.filter((x) => x.tab === t).length);
  const hs = (k) => setSort((s) => ({ k, dir: s.k === k ? -s.dir : -1 }));
  const stStyle = (s) => (s === 'RESOLVED' ? { background: '#ecfdf5', color: '#059669', border: '1px solid #a7f3d0' } : s === 'NEW' ? { background: '#f3f4f6', color: '#6b7280', border: '1px solid #e5e7eb' } : { color: '#111827' });
  const th = (k, l, al = 'left') => <th onClick={k ? () => hs(k) : undefined} style={{ color: accent, fontWeight: 600, fontSize: 12, padding: '12px 8px', textAlign: al, cursor: k ? 'pointer' : 'default', whiteSpace: 'nowrap' }}>{l}{sort.k === k && k ? (sort.dir < 0 ? ' ↓' : ' ↑') : ''}</th>;

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#f7f7f7', boxSizing: 'border-box', fontFamily: 'Inter, system-ui, sans-serif', color: '#111827' }}>
      <div style={{ display: 'flex', gap: 8, padding: '8px 12px', background: '#fff', borderBottom: '1px solid #e5e7eb', flexWrap: 'wrap' }}>
        {FILTERS.map(([l, , opts]) => (
          <label key={l} style={{ ...sel, background: '#fff', display: 'flex', alignItems: 'center', gap: 5 }}>
            {l === 'Period' ? <Calendar size={12} /> : <Filter size={12} />}{l}
            <select value={flt[l]} onChange={(e) => setFlt({ ...flt, [l]: e.target.value })} style={{ border: 0, fontWeight: 700, background: 'transparent', fontSize: 12 }}>{opts.map((o) => <option key={o}>{o}</option>)}</select>
          </label>))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(125px,1fr))', background: '#fff', padding: '10px 12px', gap: 10, borderBottom: '1px solid #e5e7eb' }}>
        {KPIS.map((k) => {
          const color = k.bad ? '#dc2626' : '#16a34a';
          return (
            <div key={k.l} onMouseEnter={() => setHk(k.l)} onMouseLeave={() => setHk(null)} style={{ padding: 6, borderRadius: 8, background: hk === k.l ? '#fafafa' : 'transparent' }}>
              <div style={{ fontSize: 11, color: '#4b5563', display: 'flex', gap: 4, alignItems: 'center' }}>{k.l}<Sparkles size={9} color="#a78bfa" /></div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 19, fontWeight: 700 }}>{k.v}</span><Spark p={k.p} color={color} />
              </div>
              <div style={{ fontSize: 10, fontWeight: 600, color }}>{k.bad ? <TrendingDown size={10} /> : <TrendingUp size={10} />} {k.d.replace('▼ ', '')}</div>
            </div>);
        })}
      </div>
      <div style={{ padding: 14 }}>
        <div style={{ display: 'flex', gap: 4, background: '#ececec', borderRadius: 14, padding: 5, overflowX: 'auto', marginBottom: 14 }}>
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} style={{ flex: '1 0 auto', border: 0, cursor: 'pointer', borderRadius: 10, padding: '8px 12px', fontSize: 12, fontWeight: 500, color: tab === t ? '#fff' : '#4b5563', background: tab === t ? 'linear-gradient(180deg,#eba840,#d68a22)' : 'transparent' }}>{t} ({count(t)})</button>))}
        </div>
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 14, padding: 12, display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 14 }}>
          <div style={{ ...sel, flex: '1 1 160px', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Search size={13} color="#6b7280" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by drift type or signal..." style={{ border: 0, background: 'transparent', outline: 'none', fontSize: 12, width: '100%' }} />
          </div>
          <select value={sev} onChange={(e) => setSev(e.target.value)} style={sel}>{['All severities', 'HIGH', 'MEDIUM', 'LOW'].map((o) => <option key={o}>{o}</option>)}</select>
          <select value={stat} onChange={(e) => setStat(e.target.value)} style={sel}>{['All statuses', 'NEW', 'IN PROGRESS', 'RESOLVED'].map((o) => <option key={o}>{o}</option>)}</select>
          <span style={{ marginLeft: 'auto', fontSize: 11, color: '#6b7280' }}>{rows.length} results</span>
        </div>
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 10, overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, minWidth: 620 }}>
            <thead><tr style={{ background: '#fff1dc' }}>{th(null, 'Drift Type')}{th(null, 'Period')}{th('f', 'Findings', 'right')}{th('sig', 'Signals', 'right')}{th('sc', 'Scopes', 'right')}{th('iv', 'Impact', 'right')}{th('s', 'Severity')}{th(null, 'Status')}</tr></thead>
            <tbody>
              {rows.map((r) => (
                <Fragment key={r.t}>
                  <tr key={r.t} onClick={() => setOpen(open === r.t ? null : r.t)} style={{ borderTop: '1px solid #f0f0f0', cursor: 'pointer', background: open === r.t ? '#fffaf0' : '#fff' }}>
                    <td style={{ padding: '12px 8px' }}>
                      <span style={{ display: 'inline-block', padding: '3px 10px', borderRadius: 8, fontWeight: 600, fontSize: 11, border: `1px solid ${r.c}`, color: r.c, background: r.c === '#d97706' ? '#fff7e6' : r.c === '#dc2626' ? '#fef2f2' : '#f3f4f6' }}>{r.t}</span>
                      <div style={{ fontSize: 11, color: '#6b7280', marginTop: 5 }}>{r.sub}</div>
                    </td>
                    <td style={{ padding: 8, color: '#4b5563' }}>23 Feb → 09 Mar</td>
                    <td style={{ padding: 8, textAlign: 'right', fontWeight: 700 }}>{r.f}</td>
                    <td style={{ padding: 8, textAlign: 'right', fontSize: 10, color: '#4b5563' }}>{r.sig}<br />{r.ids}</td>
                    <td style={{ padding: 8, textAlign: 'right' }}>{r.sc}</td>
                    <td style={{ padding: 8, textAlign: 'right', fontWeight: 700 }}>{r.imp}</td>
                    <td style={{ padding: 8 }}><span style={{ background: SEV[r.sev][0], color: SEV[r.sev][1], padding: '3px 8px', borderRadius: 8, fontSize: 10, fontWeight: 700 }}>● {r.sev}</span><div style={{ fontFamily: 'monospace', fontSize: 11, color: '#6b7280' }}>{r.s.toFixed(2)}</div></td>
                    <td style={{ padding: 8 }}><span style={{ padding: '5px 9px', borderRadius: 8, fontSize: 10, fontWeight: 600, letterSpacing: '0.05em', ...stStyle(r.st) }}>{r.st}</span></td>
                  </tr>
                  {open === r.t && <tr key={r.t + 'x'}><td colSpan={8} style={{ background: '#fffaf0', padding: '10px 14px', fontSize: 11, color: '#4b5563' }}>
                    Signals: {r.ids} — {r.f} findings across {r.sc} scopes, estimated impact {r.imp}. Severity score {r.s.toFixed(2)}.
                  </td></tr>}
                </Fragment>))}
              {!rows.length && <tr><td colSpan={8} style={{ padding: 24, textAlign: 'center', color: '#9ca3af' }}>No drifts match your filters</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
