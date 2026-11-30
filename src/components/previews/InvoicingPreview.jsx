import { useMemo, useState } from 'react';
import { X, Printer, ChevronUp, ChevronDown } from 'lucide-react';

const ITEMS = [
  { d: '10 Kt Gold - 14.666g', t: 'Gold', q: 14.666, u: 'gm', r: 1464460.6, a: 21477779.11 },
  { d: 'EF VVS-VS Round 1.4mm - 60 pcs', t: 'Diamond', q: 0.67, u: 'ct', r: 32500, a: 21775 },
  { d: 'EF VVS-VS Round 1.6mm - 61 pcs', t: 'Diamond', q: 1, u: 'ct', r: 32500, a: 32500 },
  { d: 'Making charges - 1 pcs', t: 'Labour', q: 1, u: 'pcs', r: 9532.9, a: 9532.9 },
  { d: '14 Kt Gold - 3.991g', t: 'Gold', q: 3.991, u: 'gm', r: 1344010.05, a: 5363944.12 },
  { d: 'GH VVS Round 1mm - 2 pcs', t: 'Diamond', q: 0.01, u: 'ct', r: 34500, a: 345 },
  { d: 'GH VVS Round 1.2mm - 2 pcs', t: 'Diamond', q: 0.015, u: 'ct', r: 34500, a: 517.5 },
  { d: 'GH VVS Round 1.3mm - 2 pcs', t: 'Diamond', q: 0.02, u: 'ct', r: 32000, a: 640 },
  { d: 'Making charges - 1 pcs', t: 'Labour', q: 1, u: 'pcs', r: 2594.15, a: 2594.15 },
];
const inr = (n) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
const COLS = [['d', 'Description', 'left'], ['t', 'Type', 'left'], ['q', 'Qty', 'right'], ['u', 'Unit', 'left'], ['r', 'Rate', 'right'], ['a', 'Amount', 'right']];

export default function InvoicingPreview() {
  const [sort, setSort] = useState({ k: null, dir: 1 });
  const [filter, setFilter] = useState('All');
  const [paid, setPaid] = useState(0);
  const [hover, setHover] = useState(null);
  const [closed, setClosed] = useState(false);
  const [printing, setPrinting] = useState(false);

  const rows = useMemo(() => {
    let r = ITEMS.filter((i) => filter === 'All' || i.t === filter);
    if (sort.k) r = [...r].sort((a, b) => (a[sort.k] > b[sort.k] ? 1 : -1) * sort.dir);
    return r;
  }, [sort, filter]);
  const sub = (t) => ITEMS.filter((i) => i.t === t).reduce((s, i) => s + i.a, 0);
  const total = ITEMS.reduce((s, i) => s + i.a, 0);
  const click = (k) => setSort((s) => (s.k === k ? { k, dir: -s.dir } : { k, dir: 1 }));

  const card = { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8 };
  const sumRows = [['Gold Subtotal', sub('Gold')], ['Diamond Subtotal', sub('Diamond')], ['Labour Subtotal', sub('Labour')], ['Subtotal', total], ['Total Payable', total], ['Amount Paid', paid], ['Balance Due', total - paid]];

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#fff', boxSizing: 'border-box', fontFamily: 'Inter, system-ui, sans-serif', color: '#111827' }}>
      {closed ? (
        <div style={{ padding: 40, textAlign: 'center', fontSize: 12, color: '#6b7280' }}>
          Preview closed. <button onClick={() => setClosed(false)} style={{ color: '#0e7c93', background: 'none', border: 0, cursor: 'pointer', fontWeight: 600 }}>Reopen</button>
        </div>
      ) : (<>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid #e5e7eb' }}>
          <div>
            <div style={{ fontSize: 8, letterSpacing: '0.1em', color: '#9ca3af', fontWeight: 600 }}>PURCHASE INVOICE PREVIEW</div>
            <div style={{ fontSize: 16, fontWeight: 700 }}>PINV-17421</div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button onClick={() => { setPrinting(true); setTimeout(() => setPrinting(false), 1200); }} style={{ background: '#1587a0', color: '#fff', border: 0, borderRadius: 6, padding: '7px 12px', fontSize: 11, fontWeight: 600, cursor: 'pointer', display: 'flex', gap: 5, alignItems: 'center' }}>
              <Printer size={12} />{printing ? 'Preparing PDF…' : 'Print / Save PDF'}
            </button>
            <button onClick={() => setClosed(true)} style={{ ...card, width: 28, height: 28, display: 'grid', placeItems: 'center', cursor: 'pointer' }}><X size={13} /></button>
          </div>
        </div>
        <div style={{ padding: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: 10, marginBottom: 14 }}>
            {[['VENDOR', 'Lakshmi Chain House'], ['REFERENCE', 'PO26030910703'], ['INVOICE DATE', '19/6/2026'], ['DUE DATE', '19/7/2026']].map(([l, v]) => (
              <div key={l} style={{ ...card, padding: '8px 10px' }}>
                <div style={{ fontSize: 8, color: '#9ca3af', fontWeight: 600, letterSpacing: '0.05em' }}>{l}</div>
                <div style={{ fontSize: 11, fontWeight: 600, marginTop: 3 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ ...card, overflow: 'hidden' }}>
            <div style={{ padding: '10px 14px', background: '#f9fafb', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
              <b style={{ fontSize: 11 }}>Line Items ({rows.length})</b>
              <div style={{ display: 'flex', gap: 4 }}>
                {['All', 'Gold', 'Diamond', 'Labour'].map((f) => (
                  <button key={f} onClick={() => setFilter(f)} style={{ fontSize: 10, padding: '3px 8px', borderRadius: 12, cursor: 'pointer', border: '1px solid ' + (filter === f ? '#1587a0' : '#e5e7eb'), background: filter === f ? '#e6f4f7' : '#fff', color: filter === f ? '#1587a0' : '#4b5563' }}>{f}</button>
                ))}
              </div>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 10.5 }}>
              <thead><tr style={{ borderTop: '1px solid #e5e7eb', borderBottom: '1px solid #e5e7eb' }}>
                {COLS.map(([k, l, al]) => (
                  <th key={k} onClick={() => click(k)} style={{ textAlign: al, padding: '9px 10px', fontSize: 10.5, cursor: 'pointer', whiteSpace: 'nowrap' }}>
                    {l}{sort.k === k && (sort.dir === 1 ? <ChevronUp size={10} /> : <ChevronDown size={10} />)}
                  </th>))}
              </tr></thead>
              <tbody>{rows.map((i, n) => (
                <tr key={n} onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(null)} style={{ borderBottom: '1px solid #f3f4f6', background: hover === n ? '#f0f9fb' : 'transparent' }}>
                  <td style={{ padding: '8px 10px' }}>{i.d}</td>
                  <td style={{ padding: '8px 10px', color: '#9ca3af' }}>{i.t}</td>
                  <td style={{ padding: '8px 10px', textAlign: 'right' }}>{i.q.toFixed(6)}</td>
                  <td style={{ padding: '8px 10px' }}>{i.u}</td>
                  <td style={{ padding: '8px 10px', textAlign: 'right' }}>{inr(i.r)}</td>
                  <td style={{ padding: '8px 10px', textAlign: 'right', fontWeight: 700 }}>{inr(i.a)}</td>
                </tr>))}</tbody>
            </table>
          </div>
          <div style={{ ...card, marginTop: 14, width: 'min(300px,100%)', marginLeft: 'auto' }}>
            {sumRows.map(([l, v], n) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', fontSize: 10.5, borderBottom: n < 6 ? '1px solid #f3f4f6' : 0, alignItems: 'center' }}>
                <span style={{ color: '#6b7280' }}>{l}</span>
                <b>{inr(v)}</b>
              </div>))}
            <div style={{ padding: '8px 12px', borderTop: '1px solid #f3f4f6', display: 'flex', gap: 5 }}>
              <button onClick={() => setPaid(paid ? 0 : total)} style={{ flex: 1, fontSize: 10, padding: 5, border: '1px solid #1587a0', color: '#1587a0', background: '#fff', borderRadius: 6, cursor: 'pointer' }}>{paid ? 'Mark unpaid' : 'Mark fully paid'}</button>
            </div>
          </div>
        </div>
      </>)}
    </div>
  );
}
