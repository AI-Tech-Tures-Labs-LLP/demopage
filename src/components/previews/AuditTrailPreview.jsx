import { useState } from 'react';
import { ChevronDown, ChevronRight, Plus, Minus, User, Factory, MapPin } from 'lucide-react';

const EVENTS = [
  { day: 'SAT, 13 JAN, 2024', title: 'Sales Order Created', tag: 'CREATED', who: 'Royal Gems & Jewelry', person: true, dot: '#3b82f6', detail: 'Order SO24011300001 created via online channel. Qty 2, total ₹36,149.37.' },
  { day: 'TUE, 16 JAN, 2024', title: 'Purchase Order Created', tag: 'CREATED', who: 'Shree Jewel Crafts', city: 'Mumbai', dot: '#3b82f6', detail: 'PO raised to vendor V001 for line item SO24011300001_01.' },
  { day: 'TUE, 30 JAN, 2024', title: 'Sales Invoice Created', tag: 'FINANCIAL', who: 'Royal Gems & Jewelry', person: true, dot: '#22c55e', detail: 'Invoice generated for ₹36,149.37, payment terms Net 30.' },
  { title: 'Job Card Issued', tag: 'PRODUCTION', who: 'Shree Jewel Crafts', city: 'Mumbai', dot: '#f59e0b', detail: 'Job card JC-001 issued for casting and setting.' },
  { title: 'Diamond Consumption Recorded', tag: 'PRODUCTION', who: 'Shree Jewel Crafts', city: 'Mumbai', dot: '#f59e0b', detail: 'Diamond consumed: 0.102800 ct against JC-001.' },
  { title: 'Job Card Issued', tag: 'PRODUCTION', who: 'Shree Jewel Crafts', city: 'Mumbai', dot: '#f59e0b', detail: 'Job card JC-002 issued for finishing.' },
  { title: 'Diamond Consumption Recorded', tag: 'PRODUCTION', who: 'Shree Jewel Crafts', city: 'Mumbai', dot: '#f59e0b', detail: 'Diamond consumed: 0.102800 ct against JC-002.' },
];
const TAGS = { CREATED: ['#eff6ff', '#2563eb', '#bfdbfe'], FINANCIAL: ['#ecfdf5', '#16a34a', '#a7f3d0'], PRODUCTION: ['#fffbeb', '#d97706', '#fde68a'] };
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const box = { background: '#fff', border: '1px solid #ececec', borderRadius: 14, boxShadow: '0 1px 4px rgba(0,0,0,.04)' };
const lab = { fontSize: 8, letterSpacing: '0.08em', color: '#9ca3af', textTransform: 'uppercase', fontWeight: 600 };
const pill = { fontSize: 9, fontWeight: 700, padding: '3px 9px', borderRadius: 999, background: '#ecfdf5', color: '#15803d', border: '1px solid #86efac' };

function Stat({ l, v, u, hl, sel, onClick, mono }) {
  return (
    <div onClick={onClick} style={{ border: `1px solid ${hl ? '#f8cf9a' : '#e5e7eb'}`, background: hl ? '#fff6ea' : '#fff', borderRadius: 12, padding: 10, cursor: 'pointer', outline: sel ? '2px solid #f59e0b' : 'none', transition: 'transform .12s', minHeight: 56 }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')} onMouseLeave={(e) => (e.currentTarget.style.transform = 'none')}>
      <div style={{ ...lab, color: hl ? '#d98324' : '#6b7280' }}>{l}</div>
      <div style={{ fontSize: 17, fontWeight: 700, marginTop: 6, fontFamily: mono ? MONO : 'inherit', color: hl ? '#e8962c' : '#111827' }}>{v}{u && <span style={{ fontSize: 9, color: '#9ca3af', fontWeight: 400 }}> {u}</span>}</div>
    </div>
  );
}

export default function AuditTrailPreview() {
  const [lineOpen, setLineOpen] = useState(false);
  const [open, setOpen] = useState({ 0: true });
  const [collapsed, setCollapsed] = useState(false);
  const [filter, setFilter] = useState('ALL');
  const [sel, setSel] = useState('Completion');
  const stats = [['Completion', '100.0%', '', true], ['Total Quantity', '2'], ['Gold Weight', '2.6200', 'g'], ['Diamond Carats', '0.205600', 'ct'], ['Line Items', '1'], ['Purchase Orders', '1'], ['Job Cards', '2'], ['Avg. Fulfillment', '0.0d']];
  const evs = EVENTS.map((e, i) => ({ ...e, i })).filter((e) => filter === 'ALL' || e.tag === filter);
  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#f7f7f7', padding: 14, boxSizing: 'border-box', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ fontSize: 11, color: '#9ca3af', marginBottom: 10 }}>Audit Trail › <span style={{ color: '#374151' }}>Sales Order</span> › <span style={{ fontFamily: MONO, color: '#374151' }}>SO24011300001</span></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 14, alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: 10, minWidth: 0 }}>
          <div style={{ ...box, borderTop: '3px solid #f59e0b', padding: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div><div style={lab}>Sales Order</div><div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 700, marginTop: 4 }}>SO24011300001</div></div>
              <div style={{ display: 'grid', gap: 4, justifyItems: 'end' }}><span style={pill}>CLOSED</span><span style={{ ...pill, background: '#f3f4f6', color: '#6b7280', border: '1px solid #d1d5db' }}>ONLINE</span></div>
            </div>
            <div style={{ borderTop: '1px solid #eee', margin: '10px 0', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, paddingTop: 10 }}>
              {[['Order Date', '13 Jan 2024'], ['Customer ID', 'C002'], ['Total Amount', '₹36,149.37'], ['Customer Name', 'Royal Gems & Jewelry'], ['Type', 'WHOLESALE'], ['City', 'Bangalore']].map(([l, v]) => (
                <div key={l}><div style={lab}>{l}</div><div style={{ fontSize: 11, marginTop: 3, color: l === 'Total Amount' ? '#e8962c' : '#111827', fontWeight: l === 'Total Amount' ? 600 : 400 }}>{v}</div></div>))}
            </div>
          </div>
          <div style={{ ...box, padding: 12 }}>
            <div onClick={() => setLineOpen(!lineOpen)} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <span style={{ width: 3, height: 14, background: '#f59e0b' }} />
              <span style={{ fontFamily: MONO, fontSize: 11, fontWeight: 700 }}>Line Item · SO24011300001_01</span>
              <span style={{ fontSize: 9, color: '#9ca3af' }}>Qty 2</span>
              <span style={{ ...pill, marginLeft: 'auto' }}>CLOSED</span>
              {lineOpen ? <Minus size={13} color="#f59e0b" /> : <Plus size={13} color="#f59e0b" />}
            </div>
            {lineOpen && <div style={{ fontSize: 10, color: '#4b5563', marginTop: 8, lineHeight: 1.6, borderTop: '1px solid #eee', paddingTop: 8 }}>Design 80834-22K-Q16-NC · Gold 22 Kt (1.31g/pc) · Vendor V001 · Dispatched 2 of 2</div>}
          </div>
          <div style={{ ...box, padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '10px 14px', borderBottom: '1px solid #eee', display: 'flex', gap: 8, alignItems: 'center' }}><span style={{ width: 3, height: 14, background: '#f59e0b' }} /><span style={{ ...lab, color: '#4b5563', fontSize: 10 }}>Audit Summary</span></div>
            <div style={{ padding: 12, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
              {stats.map(([l, v, u, hl], i) => <Stat key={l} l={l} v={v} u={u} hl={hl} mono={i > 1 && i < 4} sel={sel === l} onClick={() => setSel(l)} />)}
            </div>
            <div style={{ margin: '0 12px 12px', background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 8, padding: 10, display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', fontSize: 10, color: '#6b7280' }}>
              <span>Via Vendor PO: <b style={{ fontFamily: MONO, color: '#111' }}>0</b></span><span>From Stock: <b style={{ fontFamily: MONO, color: '#111' }}>0</b></span><span>Vendors: <b style={{ fontFamily: MONO, color: '#111' }}>V001</b></span>
              <span style={{ ...pill, marginLeft: 'auto', fontWeight: 600 }}>All Dispatched</span>
            </div>
          </div>
        </div>

        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
            <div><div style={{ fontSize: 13, fontWeight: 700 }}>Timeline</div><div style={{ fontSize: 10, color: '#9ca3af' }}>{evs.length} events · 4 days</div></div>
            <button onClick={() => setCollapsed(!collapsed)} style={{ fontSize: 10, color: '#6b7280', background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, padding: '5px 10px', cursor: 'pointer' }}>{collapsed ? 'Expand' : 'Collapse'}</button>
          </div>
          <div style={{ display: 'flex', gap: 4, marginBottom: 8, flexWrap: 'wrap' }}>
            {['ALL', 'CREATED', 'FINANCIAL', 'PRODUCTION'].map((t) => <button key={t} onClick={() => setFilter(t)} style={{ fontSize: 8, fontWeight: 700, padding: '3px 8px', borderRadius: 6, cursor: 'pointer', border: '1px solid #e5e7eb', background: filter === t ? '#111827' : '#fff', color: filter === t ? '#fff' : '#6b7280' }}>{t}</button>)}
          </div>
          {!collapsed && evs.map((e, k) => {
            const [bg, fg, bd] = TAGS[e.tag], isOpen = open[e.i];
            return (
              <div key={e.i}>
                {e.day && <div style={{ textAlign: 'center', fontSize: 9, letterSpacing: '0.06em', color: '#9ca3af', fontWeight: 600, margin: '10px 0' }}>{e.day}</div>}
                <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 9, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 16 }}>
                    <span style={{ width: 9, height: 9, borderRadius: '50%', background: e.dot }} />
                    {k < evs.length - 1 && <span style={{ flex: 1, width: 1, background: '#d1d5db' }} />}
                  </div>
                  <div onClick={() => setOpen({ ...open, [e.i]: !isOpen })} style={{ ...box, flex: 1, padding: '10px 12px', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 11, fontWeight: 600 }}>{e.title}</span>
                      <span style={{ fontSize: 7, fontWeight: 700, padding: '2px 6px', borderRadius: 4, background: bg, color: fg, border: `1px solid ${bd}` }}>{e.tag}</span>
                      <span style={{ marginLeft: 'auto', color: '#9ca3af' }}>{isOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}</span>
                    </div>
                    <div style={{ fontSize: 9, color: '#9ca3af', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                      12:00 am · {e.person ? <User size={10} color="#6b21a8" /> : <Factory size={10} color="#6b7280" />} <span style={{ color: '#6b7280' }}>{e.who}</span>
                      {e.city && <>· <MapPin size={10} color="#ef4444" /> <span style={{ color: '#6b7280' }}>{e.city}</span></>}
                    </div>
                    {isOpen && <div style={{ fontSize: 10, color: '#4b5563', marginTop: 8, paddingTop: 8, borderTop: '1px solid #f0f0f0', lineHeight: 1.5 }}>{e.detail}</div>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
