import { useMemo, useState } from 'react';
import { Search, AlertOctagon, AlertTriangle, TrendingDown, ArrowUpDown } from 'lucide-react';

const LEVELS = {
  Zero: { label: 'Zero Stock', color: '#dc2626', bg: '#fef2f2', border: '#fecaca', icon: AlertOctagon },
  Critical: { label: 'Critical Stock', color: '#ea580c', bg: '#fff7ed', border: '#fed7aa', icon: AlertTriangle },
  Min: { label: 'Min Stock Breach', color: '#ca8a04', bg: '#fefce8', border: '#fde68a', icon: TrendingDown },
};
const ROWS = [
  { sku: '53180-18K-Q18-NC', product: 'PROD-0029', wh: 'W001', stock: 0, safety: 10, po: 0, level: 'Zero' },
  { sku: '029921-18K-Q18-NC', product: 'PROD-0567', wh: 'W001', stock: 0, safety: 6, po: 4, level: 'Zero' },
  { sku: '81528-22K-Q16-NC', product: 'PROD-0027', wh: 'W001', stock: 0, safety: 8, po: 8, level: 'Zero' },
  { sku: '77305-14K-Q16-NC', product: 'PROD-0013', wh: 'W003', stock: 1, safety: 12, po: 5, level: 'Critical' },
  { sku: '146980-10K-Q12-IGI', product: 'PROD-0012', wh: 'W002', stock: 1, safety: 10, po: 0, level: 'Critical' },
  { sku: '69972-14K-Q12-NC', product: 'PROD-0019', wh: 'W002', stock: 2, safety: 15, po: 10, level: 'Critical' },
  { sku: '77305-14K-Q16-NC', product: 'PROD-0013', wh: 'W001', stock: 6, safety: 8, po: 0, level: 'Min' },
  { sku: '69972-14K-Q12-NC', product: 'PROD-0019', wh: 'W003', stock: 7, safety: 9, po: 3, level: 'Min' },
  { sku: '146980-10K-Q12-IGI', product: 'PROD-0012', wh: 'W001', stock: 4, safety: 5, po: 0, level: 'Min' },
];
const action = (r) => (r.po >= r.safety - r.stock ? 'PO covers shortfall' : r.po > 0 ? 'Expedite open PO' : r.level === 'Zero' ? 'Raise urgent PO' : 'Auto-create PO');
const th = { fontSize: 9, fontWeight: 700, letterSpacing: '0.05em', color: '#f97316', textTransform: 'uppercase', textAlign: 'left', padding: '10px 8px', cursor: 'pointer', whiteSpace: 'nowrap' };
const td = { fontSize: 10.5, padding: '9px 8px', color: '#4b5563' };

export default function InventoryManagementPreview() {
  const [level, setLevel] = useState(null);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState({ key: 'shortfall', dir: -1 });
  const [hl, setHl] = useState(null);

  const data = useMemo(() => ROWS.map((r, i) => ({ ...r, i, shortfall: r.safety - r.stock })), []);
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return data
      .filter((r) => (!level || r.level === level) && (!s || (r.sku + r.product + r.wh).toLowerCase().includes(s)))
      .sort((a, b) => (a[sort.key] > b[sort.key] ? 1 : a[sort.key] < b[sort.key] ? -1 : 0) * sort.dir);
  }, [data, level, q, sort]);
  const setSortKey = (key) => setSort((s) => ({ key, dir: s.key === key ? -s.dir : 1 }));
  const cols = [['sku', 'SKU'], ['product', 'Product'], ['wh', 'Warehouse'], ['stock', 'Stock'], ['safety', 'Safety Level'], ['shortfall', 'Shortfall'], ['po', 'Open PO'], ['act', 'System Action']];

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#fffaf4', padding: 14, boxSizing: 'border-box', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ fontSize: 18, fontWeight: 700, color: '#111827' }}>Inventory</div>
      <div style={{ fontSize: 10, color: '#6b7280', marginBottom: 10 }}>Stock alerts across {data.length} items - click a card to filter</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 10 }}>
        {Object.entries(LEVELS).map(([k, L]) => {
          const on = level === k; const Icon = L.icon;
          return (
            <div key={k} onClick={() => setLevel(on ? null : k)} style={{ cursor: 'pointer', background: on ? L.bg : '#fff', border: `1px solid ${on ? L.color : L.border}`, borderRadius: 8, padding: 10, boxShadow: on ? `0 0 0 2px ${L.border}` : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: L.color, fontSize: 10, fontWeight: 600 }}><Icon size={12} />{L.label}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#111827' }}>{data.filter((r) => r.level === k).length}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'relative', marginBottom: 8 }}>
        <Search size={12} style={{ position: 'absolute', left: 8, top: 8, color: '#9ca3af' }} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search SKU, product, warehouse..." style={{ width: '100%', boxSizing: 'border-box', fontSize: 10.5, padding: '6px 8px 6px 26px', border: '1px solid #e5e7eb', borderRadius: 6 }} />
      </div>
      <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 620 }}>
          <thead><tr style={{ background: '#fff1e3' }}>
            {cols.map(([k, h]) => <th key={k} style={th} onClick={() => k !== 'act' && setSortKey(k)}>{h} {sort.key === k && <ArrowUpDown size={9} style={{ verticalAlign: -1 }} />}</th>)}
          </tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={8} style={{ ...td, textAlign: 'center', padding: 24, color: '#9ca3af' }}>No items</td></tr>}
            {rows.map((r) => {
              const L = LEVELS[r.level];
              return (
                <tr key={r.i} onMouseEnter={() => setHl(r.i)} onMouseLeave={() => setHl(null)} style={{ borderTop: '1px solid #f3f4f6', background: hl === r.i ? '#fffaf4' : '#fff' }}>
                  <td style={{ ...td, fontFamily: 'ui-monospace, monospace' }}>{r.sku}</td>
                  <td style={td}>{r.product}</td>
                  <td style={td}>{r.wh}</td>
                  <td style={{ ...td, color: L.color, fontWeight: 700 }}>{r.stock}</td>
                  <td style={td}>{r.safety}</td>
                  <td style={{ ...td, fontWeight: 600, color: '#111827' }}>{r.shortfall}</td>
                  <td style={td}>{r.po || '-'}</td>
                  <td style={td}><span style={{ fontSize: 9, fontWeight: 600, padding: '3px 8px', borderRadius: 999, background: L.bg, color: L.color, border: `1px solid ${L.border}`, whiteSpace: 'nowrap' }}>{action(r)}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
