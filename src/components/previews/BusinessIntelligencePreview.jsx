import { useMemo, useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const STATS = [
  { label: 'Total Products', value: '1,247', note: '+12% from last month', up: true, tint: '#e8f5ee' },
  { label: 'Active Products', value: '1,089', note: '87.3% of total', up: true, tint: '#dcf3ee' },
  { label: 'Low Stock Items', value: '42', note: 'Needs attention', up: false, tint: '#fbf1d8' },
  { label: 'Out of Stock', value: '15', note: 'Reorder required', up: false, tint: '#fbe4e4' },
];
const CATS = [['Rings', 456], ['Necklaces', 312], ['Earrings', 234], ['Bracelets', 156], ['Pendants', 89]];
const PURITY = [['18 Kt', 567, '#2563eb'], ['14 Kt', 423, '#16a34a'], ['22 Kt', 189, '#d97706'], ['Other', 68, '#4b5563']];
const PRODUCTS = [
  { name: 'Diamond Solitaire Ring', sku: 'RNG-001', views: 1245, carts: 89, sales: 23, value: 125000 },
  { name: 'Gold Chain Necklace', sku: 'NCK-045', views: 987, carts: 67, sales: 19, value: 98000 },
  { name: 'Pearl Drop Earrings', sku: 'ERG-023', views: 876, carts: 54, sales: 15, value: 67000 },
  { name: 'Tennis Bracelet', sku: 'BRC-012', views: 765, carts: 43, sales: 12, value: 54000 },
  { name: 'Heart Pendant', sku: 'PND-089', views: 654, carts: 38, sales: 10, value: 43000 },
];
const COLS = [['name', 'PRODUCT', 'left'], ['sku', 'SKU', 'left'], ['views', 'VIEWS', 'right'], ['carts', 'CARTS', 'right'], ['sales', 'SALES', 'right'], ['value', 'VALUE', 'right']];

const card = { background: '#fff', borderRadius: 14, boxShadow: '0 1px 4px rgba(0,0,0,.08)' };

function Bars({ title, sub, rows, color, pctColor }) {
  const [hover, setHover] = useState(null);
  const total = rows.reduce((s, r) => s + r[1], 0);
  const max = Math.max(...rows.map((r) => r[1]));
  return (
    <div style={{ ...card, padding: 18, flex: '1 1 280px', minWidth: 0 }}>
      <div style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>{title}</div>
      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 14 }}>{sub}</div>
      {rows.map((r, i) => {
        const c = r[2] || color;
        return (
          <div key={r[0]} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} style={{ marginBottom: 12, opacity: hover === null || hover === i ? 1 : 0.5, transition: 'opacity .15s' }}>
            <div style={{ display: 'flex', fontSize: 11, color: '#374151', marginBottom: 4 }}>
              <span style={{ flex: 1 }}>{r[0]}</span>
              <span style={{ color: '#6b7280', marginRight: 10 }}>{r[1]}</span>
              <span style={{ fontWeight: 700, color: pctColor || '#111827', minWidth: 36, textAlign: 'right' }}>{((r[1] / total) * 100).toFixed(1)}%</span>
            </div>
            <div style={{ height: 5, borderRadius: 3, background: '#e5e7eb' }}>
              <div style={{ width: `${(r[1] / max) * 100 * 0.62 + (hover === i ? 4 : 0)}%`, height: '100%', borderRadius: 3, background: c, transition: 'width .2s' }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function BusinessIntelligencePreview() {
  const [sort, setSort] = useState({ key: 'value', dir: -1 });
  const [selected, setSelected] = useState(null);
  const [activeStat, setActiveStat] = useState(null);

  const rows = useMemo(() => [...PRODUCTS].sort((a, b) => {
    const x = a[sort.key], y = b[sort.key];
    return (typeof x === 'string' ? x.localeCompare(y) : x - y) * sort.dir;
  }), [sort]);
  const onSort = (k) => setSort((s) => (s.key === k ? { key: k, dir: -s.dir } : { key: k, dir: -1 }));
  const th = { fontSize: 10, fontWeight: 600, letterSpacing: '0.05em', color: '#6b7280', padding: '10px 12px', cursor: 'pointer', userSelect: 'none', whiteSpace: 'nowrap' };

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#f3f4f6', padding: 14, boxSizing: 'border-box', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
        {STATS.map((s, i) => (
          <div key={s.label} onClick={() => setActiveStat(activeStat === i ? null : i)}
            style={{ ...card, flex: '1 1 130px', padding: '12px 14px', cursor: 'pointer', border: `1px solid ${activeStat === i ? '#4f46e5' : s.tint}`, background: activeStat === i ? s.tint : '#fff' }}>
            <div style={{ fontSize: 11, color: '#6b7280' }}>{s.label}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#111827', margin: '4px 0' }}>{s.value}</div>
            <div style={{ fontSize: 11, color: s.up ? '#16a34a' : '#dc2626', display: 'flex', alignItems: 'center', gap: 4 }}>
              {s.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}{s.note}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
        <Bars title="Products by Category" sub="Distribution across categories" rows={CATS} color="#4f46e5" pctColor="#4f46e5" />
        <Bars title="Metal Purity Distribution" sub="Breakdown by karat" rows={PURITY} />
      </div>

      <div style={{ ...card, overflow: 'hidden' }}>
        <div style={{ padding: '18px 18px 14px' }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#111827' }}>Top Performing Products</div>
          <div style={{ fontSize: 11, color: '#6b7280' }}>Based on views, cart additions, and sales</div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 520 }}>
            <thead>
              <tr style={{ background: '#f9fafb' }}>
                {COLS.map(([k, label, al]) => (
                  <th key={k} onClick={() => onSort(k)} style={{ ...th, textAlign: al }}>
                    {label}{sort.key === k ? (sort.dir === 1 ? ' ▲' : ' ▼') : ''}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((p, i) => (
                <tr key={p.sku} onClick={() => setSelected(selected === p.sku ? null : p.sku)}
                  style={{ borderTop: '1px solid #f0f0f0', cursor: 'pointer', background: selected === p.sku ? '#eef2ff' : 'transparent' }}>
                  <td style={{ padding: '12px', fontSize: 12, color: '#111827' }}>
                    <span style={{ display: 'inline-block', background: '#e0e7ff', color: '#4f46e5', fontWeight: 600, fontSize: 11, padding: '4px 7px', borderRadius: 6, marginRight: 10 }}>#{i + 1}</span>{p.name}
                  </td>
                  <td style={{ padding: 12, fontSize: 10, color: '#6b7280', fontFamily: 'ui-monospace, monospace' }}>{p.sku}</td>
                  <td style={{ padding: 12, fontSize: 12, textAlign: 'right' }}>{p.views.toLocaleString()}</td>
                  <td style={{ padding: 12, fontSize: 12, textAlign: 'right' }}>{p.carts}</td>
                  <td style={{ padding: 12, fontSize: 12, textAlign: 'right', color: '#16a34a', fontWeight: 600 }}>{p.sales}</td>
                  <td style={{ padding: 12, fontSize: 12, textAlign: 'right', color: '#4f46e5', fontWeight: 700 }}>₹{p.value.toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {selected && (() => {
          const p = PRODUCTS.find((x) => x.sku === selected);
          return <div style={{ padding: '10px 18px', fontSize: 11, color: '#374151', background: '#eef2ff' }}>
            {p.name}: view-to-cart {((p.carts / p.views) * 100).toFixed(1)}%, cart-to-sale {((p.sales / p.carts) * 100).toFixed(1)}%
          </div>;
        })()}
      </div>
    </div>
  );
}
