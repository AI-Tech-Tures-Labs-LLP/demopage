import { useMemo, useState } from 'react';
import { Search, ChevronDown, ChevronRight, ShoppingBag } from 'lucide-react';

const ORDERS = [
  { id: 'SO26030518500', customer: 'C002', type: 'online', date: '2026-03-05', status: 'Open', total: 5682986, items: [{ product: 'PROD-0045', design: '80834-22K-Q16-NC', qty: 4, qtyStatus: 'Open', vendor: 'V001', price: 1420747, gold: '22 Kt (0.58g)' }] },
  { id: 'SO26030518499', customer: 'C002', type: 'online', date: '2026-03-05', status: 'Open', total: 631603.56, items: [{ product: 'PROD-0112', design: '70211-18K-Q12-NC', qty: 1, qtyStatus: 'Open', vendor: 'V004', price: 631603.56, gold: '18 Kt (3.2g)' }] },
  { id: 'SO26030518498', customer: 'C060', type: 'stack hunter app', date: '2026-03-05', status: 'Open', total: 2825436.72, items: [
    { product: 'PROD-0210', design: '55120-22K-Q10-NC', qty: 1, qtyStatus: 'Open', vendor: 'V002', price: 1025436.72, gold: '22 Kt (6.1g)' },
    { product: 'PROD-0211', design: '55121-22K-Q10-NC', qty: 1, qtyStatus: 'Open', vendor: 'V002', price: 900000, gold: '22 Kt (5.4g)' },
    { product: 'PROD-0305', design: '33410-18K-Q08-NC', qty: 2, qtyStatus: 'Open', vendor: 'V007', price: 900000, gold: '18 Kt (4.8g)' } ] },
  { id: 'SO26030518497', customer: 'C036', type: 'stack hunter app', date: '2026-03-05', status: 'Cancelled', total: 434684.27, items: [{ product: 'PROD-0098', design: '41820-18K-Q14-NC', qty: 1, qtyStatus: 'Cancelled', vendor: 'V003', price: 434684.27, gold: '18 Kt (2.9g)' }] },
  { id: 'SO26030518496', customer: 'C062', type: 'stack hunter app', date: '2026-03-04', status: 'Open', total: 790039.26, items: [{ product: 'PROD-0150', design: '62200-22K-Q09-NC', qty: 1, qtyStatus: 'Open', vendor: 'V001', price: 790039.26, gold: '22 Kt (4.4g)' }] },
  { id: 'SO26030518495', customer: 'C071', type: 'stack hunter app', date: '2026-03-03', status: 'Open', total: 3076010.65, items: [
    { product: 'PROD-0400', design: '90001-22K-Q20-NC', qty: 1, qtyStatus: 'Open', vendor: 'V005', price: 1500000, gold: '22 Kt (9.0g)' },
    { product: 'PROD-0401', design: '90002-22K-Q20-NC', qty: 2, qtyStatus: 'Open', vendor: 'V005', price: 1576010.65, gold: '22 Kt (10.2g)' } ] },
  { id: 'SO26030518494', customer: 'C018', type: 'online', date: '2026-02-20', status: 'Closed', total: 205643.8, items: [{ product: 'PROD-0077', design: '30110-18K-Q05-NC', qty: 1, qtyStatus: 'Closed', vendor: 'V006', price: 205643.8, gold: '18 Kt (1.4g)' }] },
];

const RANGES = { 'All Time': null, 'Last 7 days': 7, 'Last 30 days': 30 };
const STATUS_STYLE = {
  Open: { background: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe' },
  Cancelled: { background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' },
  Closed: { background: '#f3f4f6', color: '#4b5563', border: '1px solid #d1d5db' },
};
const inr = (n) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
const NOW = new Date('2026-03-06');

const th = { fontSize: 9, fontWeight: 700, letterSpacing: '0.04em', color: '#6b7280', textTransform: 'uppercase', textAlign: 'left', padding: '8px 6px' };
const td = { fontSize: 10, padding: '8px 6px', color: '#374151' };
const select = { fontSize: 10, padding: '6px 8px', border: '1px solid #e5e7eb', borderRadius: 6, background: '#fff', color: '#374151' };

export default function SalesOrdersPreview() {
  const [query, setQuery] = useState('');
  const [range, setRange] = useState('All Time');
  const [status, setStatus] = useState('All Status');
  const [expanded, setExpanded] = useState('SO26030518500');
  const [tab, setTab] = useState('items');
  const [selected, setSelected] = useState({});

  const rows = useMemo(() => ORDERS.filter((o) => {
    const q = query.trim().toLowerCase();
    if (q && !o.id.toLowerCase().includes(q) && !o.customer.toLowerCase().includes(q)) return false;
    if (status !== 'All Status' && o.status !== status) return false;
    const days = RANGES[range];
    return !days || (NOW - new Date(o.date)) / 864e5 <= days;
  }), [query, range, status]);

  const toggleRow = (id) => { setExpanded(expanded === id ? null : id); setTab('items'); };

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#f9fafb', padding: 14, boxSizing: 'border-box', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <div style={{ width: 34, height: 34, borderRadius: 8, background: '#fff1e0', color: '#e8962c', display: 'grid', placeItems: 'center' }}><ShoppingBag size={16} /></div>
        <div>
          <div style={{ fontSize: 17, fontWeight: 700, color: '#111827' }}>Sales Orders</div>
          <div style={{ fontSize: 10, color: '#6b7280' }}>Track and manage customer orders</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, padding: 8, marginBottom: 10 }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={12} style={{ position: 'absolute', left: 8, top: 8, color: '#9ca3af' }} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search SO ID, customer..."
            style={{ ...select, width: '100%', boxSizing: 'border-box', paddingLeft: 26 }} />
        </div>
        <select value={range} onChange={(e) => setRange(e.target.value)} style={select}>{Object.keys(RANGES).map((r) => <option key={r}>{r}</option>)}</select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={select}>{['All Status', 'Open', 'Closed', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}</select>
      </div>

      <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 520 }}>
          <thead><tr style={{ background: '#f9fafb' }}>
            <th style={{ ...th, width: 36 }} />
            {['SO ID', 'Customer', 'Order Type', 'Order Date', 'Status', 'Lines', 'Total Amount'].map((h) => <th key={h} style={th}>{h}</th>)}
          </tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={8} style={{ ...td, textAlign: 'center', padding: 24, color: '#9ca3af' }}>No orders match your filters</td></tr>}
            {rows.map((o) => {
              const open = expanded === o.id;
              return [
                <tr key={o.id} onClick={() => toggleRow(o.id)} style={{ cursor: 'pointer', borderTop: '1px solid #f1f5f9', background: open ? '#f5f3ff' : 'transparent' }}>
                  <td style={td} onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" checked={!!selected[o.id]} onChange={() => setSelected({ ...selected, [o.id]: !selected[o.id] })} />
                  </td>
                  <td style={{ ...td, fontWeight: 700, color: '#111827' }}>
                    {open ? <ChevronDown size={11} style={{ verticalAlign: -2, marginRight: 4 }} /> : <ChevronRight size={11} style={{ verticalAlign: -2, marginRight: 4 }} />}{o.id}
                  </td>
                  <td style={{ ...td, fontWeight: 600 }}>{o.customer}</td>
                  <td style={td}>{o.type}</td>
                  <td style={td}>{fmtDate(o.date)}</td>
                  <td style={td}><span style={{ ...STATUS_STYLE[o.status], fontSize: 9, padding: '2px 8px', borderRadius: 999 }}>{o.status}</span></td>
                  <td style={td}>{o.items.length}</td>
                  <td style={{ ...td, fontWeight: 700 }}>{inr(o.total)}</td>
                </tr>,
                open && (
                  <tr key={o.id + '-d'}><td colSpan={8} style={{ background: '#fafafa', padding: '8px 12px' }}>
                    <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                      {[['items', `ORDER ITEMS ${o.items.length}`], ['fulfill', 'FULFILL FROM INVENTORY']].map(([k, label]) => (
                        <button key={k} onClick={() => setTab(k)} style={{ fontSize: 9, fontWeight: 700, padding: '4px 10px', borderRadius: 6, cursor: 'pointer',
                          border: '1px solid ' + (tab === k ? '#c4b5fd' : '#e5e7eb'), background: tab === k ? '#ede9fe' : '#fff', color: tab === k ? '#6d28d9' : '#6b7280' }}>{label}</button>
                      ))}
                    </div>
                    {tab === 'items' ? (
                      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead><tr>{['Product', 'Design No', 'Quantity', 'Vendor', 'Price', 'Gold'].map((h) => <th key={h} style={th}>{h}</th>)}</tr></thead>
                        <tbody>{o.items.map((it) => (
                          <tr key={it.product} style={{ borderTop: '1px solid #eef0f3' }}>
                            <td style={{ ...td, fontWeight: 600 }}>{it.product}</td>
                            <td style={{ ...td, fontFamily: 'monospace' }}>{it.design}</td>
                            <td style={td}>{it.qty} <span style={{ color: '#2563eb' }}>({it.qtyStatus})</span></td>
                            <td style={td}>{it.vendor}</td>
                            <td style={{ ...td, fontWeight: 600 }}>{inr(it.price)}</td>
                            <td style={{ ...td, color: '#c2680a', fontWeight: 600 }}>{it.gold}</td>
                          </tr>))}</tbody>
                      </table>
                    ) : (
                      <div style={{ fontSize: 10, color: '#374151', padding: '8px 2px' }}>
                        {o.items.length} line(s) can be checked against stock in the Inventory tab.
                        <button onClick={() => alert('Demo: fulfilment request created for ' + o.id)} style={{ marginLeft: 10, fontSize: 10, padding: '4px 10px', borderRadius: 6, border: 'none', background: '#e8962c', color: '#fff', cursor: 'pointer' }}>Fulfill from inventory</button>
                      </div>
                    )}
                  </td></tr>
                ),
              ];
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
