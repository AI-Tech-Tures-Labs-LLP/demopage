import { useMemo, useState } from 'react';

const ST = {
  Healthy: { color: '#15803d', bg: '#f0fdf4', border: '#bbf7d0' },
  Watch: { color: '#b45309', bg: '#fffbeb', border: '#fde68a' },
  Critical: { color: '#b91c1c', bg: '#fef2f2', border: '#fecaca' },
};
const RM = [
  { name: 'Gold 22 Kt', type: 'Gold', stock: '4,820 g', daily: 62 },
  { name: 'Gold 18 Kt', type: 'Gold', stock: '3,950 g', daily: 71 },
  { name: 'Gold 14 Kt', type: 'Gold', stock: '1,120 g', daily: 58 },
  { name: 'Gold 10 Kt', type: 'Gold', stock: '310 g', daily: 44 },
  { name: 'Diamond Round 1.30mm', type: 'Diamond', stock: '640 ct', daily: 12 },
  { name: 'Diamond Marquise 2x1', type: 'Diamond', stock: '95 ct', daily: 7 },
  { name: 'Diamond Princess 1.5mm', type: 'Diamond', stock: '210 ct', daily: 9 },
  { name: 'Diamond Pear 3x2', type: 'Diamond', stock: '18 ct', daily: 5 },
].map((r) => {
  const n = parseInt(r.stock.replace(/,/g, ''), 10);
  const cover = Math.round(r.type === 'Gold' ? n / (r.daily / 4) : n / (r.daily / 8));
  return { ...r, cover, status: cover >= 30 ? 'Healthy' : cover >= 12 ? 'Watch' : 'Critical' };
});
const WEEKS = Array.from({ length: 16 }, (_, i) => `W${i + 1}`);
const seed = (a, b) => ((a * 37 + b * 91) % 17) / 17;
const th = { fontSize: 9, fontWeight: 700, letterSpacing: '0.04em', color: '#6b7280', textTransform: 'uppercase', textAlign: 'left', padding: '8px 8px' };
const td = { fontSize: 10.5, padding: '8px', color: '#374151' };

export default function RawMaterialsPreview() {
  const [tab, setTab] = useState('Stock Position');
  const [status, setStatus] = useState('All');
  const [type, setType] = useState('All');
  const [cell, setCell] = useState(null);

  const rows = useMemo(() => RM.filter((r) => (status === 'All' || r.status === status) && (type === 'All' || r.type === type)), [status, type]);
  const chip = (active, c) => ({ fontSize: 10, fontWeight: 600, padding: '4px 11px', borderRadius: 999, cursor: 'pointer', border: `1px solid ${active ? c : '#e5e7eb'}`, background: active ? c : '#fff', color: active ? '#fff' : '#4b5563' });

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#f7f7f7', padding: 14, boxSizing: 'border-box', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ fontSize: 17, fontWeight: 700, color: '#111827' }}>RM Intelligence</div>
      <div style={{ fontSize: 10, color: '#6b7280', marginBottom: 10 }}>Raw material position and forward demand</div>
      <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid #e5e7eb', marginBottom: 10 }}>
        {['Stock Position', 'Forward Calendar'].map((t) => (
          <div key={t} onClick={() => setTab(t)} style={{ fontSize: 11, fontWeight: 600, padding: '7px 12px', cursor: 'pointer', color: tab === t ? '#ea580c' : '#6b7280', borderBottom: `2px solid ${tab === t ? '#f97316' : 'transparent'}` }}>{t}</div>
        ))}
      </div>

      {tab === 'Stock Position' ? (
        <>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10, alignItems: 'center' }}>
            {['All', 'Healthy', 'Watch', 'Critical'].map((s) => (
              <button key={s} onClick={() => setStatus(s)} style={chip(status === s, s === 'All' ? '#374151' : ST[s].color)}>
                {s}{s !== 'All' && ` (${RM.filter((r) => r.status === s).length})`}
              </button>
            ))}
            <select value={type} onChange={(e) => setType(e.target.value)} style={{ marginLeft: 'auto', fontSize: 10, padding: '5px 8px', border: '1px solid #e5e7eb', borderRadius: 6, background: '#fff' }}>
              {['All', 'Gold', 'Diamond'].map((t) => <option key={t}>{t === 'All' ? 'All materials' : t}</option>)}
            </select>
          </div>
          <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 500 }}>
              <thead><tr style={{ background: '#f9fafb' }}>{['Spec', 'Type', 'On hand', 'Days of cover', 'Status'].map((h) => <th key={h} style={th}>{h}</th>)}</tr></thead>
              <tbody>
                {rows.length === 0 && <tr><td colSpan={5} style={{ ...td, textAlign: 'center', padding: 24, color: '#9ca3af' }}>No specs match</td></tr>}
                {rows.map((r) => (
                  <tr key={r.name} style={{ borderTop: '1px solid #f3f4f6' }}>
                    <td style={{ ...td, fontWeight: 600 }}>{r.name}</td>
                    <td style={td}>{r.type}</td>
                    <td style={td}>{r.stock}</td>
                    <td style={td}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 70, height: 6, background: '#f3f4f6', borderRadius: 3 }}><div style={{ width: `${Math.min(100, (r.cover / 60) * 100)}%`, height: 6, borderRadius: 3, background: ST[r.status].color }} /></div>
                        {r.cover}d
                      </div>
                    </td>
                    <td style={td}><span style={{ fontSize: 9, fontWeight: 700, padding: '3px 9px', borderRadius: 999, color: ST[r.status].color, background: ST[r.status].bg, border: `1px solid ${ST[r.status].border}` }}>{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, overflowX: 'auto', padding: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '110px repeat(16, minmax(28px, 1fr))', gap: 3, minWidth: 620 }}>
            <div />
            {WEEKS.map((w) => <div key={w} style={{ fontSize: 8, color: '#6b7280', textAlign: 'center', fontWeight: 600 }}>{w}</div>)}
            {RM.map((r, ri) => (
              <div key={r.name} style={{ display: 'contents' }}>
                <div style={{ fontSize: 9.5, color: '#374151', alignSelf: 'center', fontWeight: 600 }}>{r.name}</div>
                {WEEKS.map((w, wi) => {
                  const v = seed(ri, wi); const hot = r.status === 'Critical' ? v + 0.25 : r.status === 'Watch' ? v + 0.1 : v;
                  const c = hot > 0.85 ? '#ef4444' : hot > 0.55 ? '#fbbf24' : '#86efac';
                  const key = `${ri}-${wi}`;
                  return <div key={w} onMouseEnter={() => setCell({ key, r, w, d: Math.round(v * 100) })} onMouseLeave={() => setCell(null)} style={{ height: 22, borderRadius: 3, background: c, opacity: cell && cell.key !== key ? 0.6 : 1, outline: cell?.key === key ? '2px solid #111827' : 'none' }} />;
                })}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 10, color: '#6b7280', marginTop: 10, minHeight: 14 }}>{cell ? `${cell.r.name} - ${cell.w}: projected demand ${cell.d} units` : 'Hover a cell to see projected demand. Green = covered, amber = watch, red = shortfall.'}</div>
        </div>
      )}
    </div>
  );
}
