import { useState } from 'react';
import { Eye, EyeOff, Pencil, Download, Filter, BarChart3, TrendingUp } from 'lucide-react';

const KPIS = [
  { label: 'Total Outstanding Balance', value: '₹80.23 Cr', color: '#ca8a04' },
  { label: 'Customers With Outstanding Balances', value: '123', color: '#3b82f6' },
  { label: 'Invoices Pending Payment', value: '1,274', color: '#8b5cf6' },
  { label: 'Critically Overdue (>90 days)', value: '₹2.33 Cr', color: '#f59e0b' },
  { label: 'Average Days Overdue (per invoice)', value: '55.9', color: '#22b8cf' },
];
const TOP = [7.3, 6.9, 4.7, 3.3, 2.9, 1.1, 1.05, 1.0, 0.95, 0.9, 0.88, 0.85, 0.8, 0.75, 0.7];
const AGING = [['Not Yet Due', 25.8], ['0-30 days', 25.3], ['31-60 days', 18.2], ['61-90 days', 8], ['>90 days', 2.3]];
const TYPES = [['RETAILER', 58, '#8f94f5'], ['DISTRIBUTOR', 18, '#b48cf8'], ['WHOLESALE', 24, '#e87cb4']];
const PAY = [['partial', 36], ['unpaid', 43.5]];

const card = { background: '#fffdf8', border: '1px solid #f3e9c8', borderRadius: 10, padding: 12, boxSizing: 'border-box', minWidth: 0 };
const iconBtn = { width: 24, height: 24, border: '1px solid #f3e9c8', background: '#fff', borderRadius: 6, display: 'grid', placeItems: 'center', cursor: 'pointer', color: '#6b7280', padding: 0 };

function Card({ title, children, filterable, onFilter, filterActive }) {
  const [hidden, setHidden] = useState(false);
  const [flash, setFlash] = useState('');
  const act = (m) => { setFlash(m); setTimeout(() => setFlash(''), 1200); };
  return (
    <div style={card}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
        <div style={{ flex: 1, fontSize: 11, fontWeight: 600, color: '#1f2937' }}>{title}</div>
        {flash && <span style={{ fontSize: 9, color: '#16a34a', marginRight: 4 }}>{flash}</span>}
        <button style={iconBtn} onClick={() => setHidden(!hidden)} title="Toggle">{hidden ? <EyeOff size={11} /> : <Eye size={11} />}</button>
        <button style={iconBtn} onClick={() => act('Edit mode')}><Pencil size={11} /></button>
        <button style={iconBtn} onClick={() => act('Exported')}><Download size={11} /></button>
        <button style={{ ...iconBtn, background: filterActive ? '#eef2ff' : '#fff', color: filterActive ? '#4f46e5' : '#6b7280' }} onClick={onFilter} disabled={!filterable}><Filter size={11} /></button>
      </div>
      {hidden ? <div style={{ fontSize: 10, color: '#9ca3af', padding: '30px 0', textAlign: 'center' }}>Chart hidden</div> : children}
    </div>
  );
}

function Bars({ data, max, fill, stroke, unit, ticks }) {
  const [hov, setHov] = useState(null);
  const W = 300, H = 150, L = 38, B = 22;
  const bw = (W - L) / data.length;
  return (
    <svg viewBox={`0 0 ${W} ${H + B}`} style={{ width: '100%', display: 'block' }}>
      {ticks.map((t) => { const y = H - (t / max) * (H - 6); return <g key={t}><line x1={L} x2={W} y1={y} y2={y} stroke="#eee" /><text x={L - 4} y={y + 3} fontSize={7} textAnchor="end" fill="#6b7280">₹{t} Cr</text></g>; })}
      {data.map(([n, v], i) => {
        const h = (v / max) * (H - 6), x = L + i * bw + bw * 0.1;
        return <g key={n} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
          <rect x={x} y={H - h} width={bw * 0.8} height={h} rx={4} fill={hov === i ? stroke : fill} fillOpacity={hov === i ? 0.35 : 1} stroke={stroke} strokeWidth={1.2} />
          <text x={x + bw * 0.4} y={H + 12} fontSize={7} textAnchor="middle" fill="#6b7280">{n}</text>
          {hov === i && <text x={x + bw * 0.4} y={H - h - 4} fontSize={8} fontWeight={700} textAnchor="middle" fill="#111827">{unit}{v} Cr</text>}
        </g>;
      })}
    </svg>
  );
}

export default function AutomatedReportsPreview() {
  const [kpi, setKpi] = useState(0);
  const [topN, setTopN] = useState(15);
  const [hov, setHov] = useState(null);
  const [off, setOff] = useState({});
  const [hovBar, setHovBar] = useState(null);
  const top = TOP.slice(0, topN);
  const active = TYPES.filter((t) => !off[t[0]]);
  const total = active.reduce((s, t) => s + t[1], 0) || 1;
  let acc = 0;
  const R = 62, r = 32, C = 80;
  const arcs = active.map(([n, v, c]) => {
    const a0 = (acc / total) * 2 * Math.PI - Math.PI / 2; acc += v;
    const a1 = (acc / total) * 2 * Math.PI - Math.PI / 2 - 0.0001;
    const p = (rad, a) => [C + rad * Math.cos(a), C + rad * Math.sin(a)];
    const [x0, y0] = p(R, a0), [x1, y1] = p(R, a1), [x2, y2] = p(r, a1), [x3, y3] = p(r, a0);
    const lg = a1 - a0 > Math.PI ? 1 : 0;
    return { n, v, c, d: `M${x0} ${y0} A${R} ${R} 0 ${lg} 1 ${x1} ${y1} L${x2} ${y2} A${r} ${r} 0 ${lg} 0 ${x3} ${y3}Z` };
  });
  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#f8f8f6', padding: 12, boxSizing: 'border-box', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.08em', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}><BarChart3 size={10} color="#f59e0b" />KEY PERFORMANCE INDICATORS</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(110px,1fr))', gap: 8, marginBottom: 12 }}>
        {KPIS.map((k, i) => (
          <div key={k.label} onClick={() => setKpi(i)} style={{ ...card, borderTop: `3px solid ${k.color}`, cursor: 'pointer', boxShadow: kpi === i ? `0 0 0 2px ${k.color}55` : 'none', transition: 'box-shadow .15s' }}>
            <div style={{ fontSize: 8, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#9ca3af', minHeight: 22 }}>{k.label}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#111827', marginTop: 4 }}>{k.value}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.08em', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}><TrendingUp size={10} color="#f59e0b" />VISUAL ANALYTICS</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 10 }}>
        <Card title={`Top ${topN} Customers by Outstanding Balance`} filterable filterActive={topN !== 15} onFilter={() => setTopN(topN === 15 ? 5 : topN === 5 ? 10 : 15)}>
          <svg viewBox="0 0 300 190" style={{ width: '100%', display: 'block' }}>
            {top.map((v, i) => {
              const h = Math.min(8, 170 / topN - 3), y = 6 + i * (170 / topN);
              return <g key={i} onMouseEnter={() => setHovBar(i)} onMouseLeave={() => setHovBar(null)}>
                <rect x={26} y={y} width={(v / 8) * 260} height={h} rx={h / 2} fill={hovBar === i ? '#c7c9fb' : '#e0e1fc'} stroke="#6366f1" strokeWidth={1} />
                {i % 2 === 0 && <text x={20} y={y + h - 1} fontSize={7} textAnchor="end" fill="#6b7280">{i}</text>}
                {hovBar === i && <text x={Math.min((v / 8) * 260 + 32, 240)} y={y + h - 1} fontSize={8} fontWeight={700} fill="#111827">₹{v.toFixed(2)} Cr</text>}
              </g>;
            })}
            {[0, 2, 4, 6, 8].map((t) => <text key={t} x={26 + (t / 8) * 260} y={184} fontSize={7} textAnchor="middle" fill="#6b7280">₹{t}.00 Cr</text>)}
          </svg>
        </Card>
        <Card title="Outstanding Balance by Aging Bucket"><Bars data={AGING} max={30} fill="#e8e9fd" stroke="#6366f1" unit="₹" ticks={[0, 10, 20, 30]} /></Card>
        <Card title="Outstanding Invoice Count by Customer Type">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
            <svg viewBox="0 0 160 160" style={{ width: 150 }}>
              {arcs.map((a) => <path key={a.n} d={a.d} fill={a.c} opacity={hov && hov !== a.n ? 0.5 : 1} onMouseEnter={() => setHov(a.n)} onMouseLeave={() => setHov(null)} stroke="#fff" strokeWidth={1} />)}
              <text x={C} y={C - 2} fontSize={9} textAnchor="middle" fill="#6b7280">{hov || 'Total'}</text>
              <text x={C} y={C + 11} fontSize={11} fontWeight={700} textAnchor="middle" fill="#111827">{hov ? Math.round((TYPES.find((t) => t[0] === hov)[1] / total) * 100) + '%' : '1,274'}</text>
            </svg>
            <div>{TYPES.map(([n, , c]) => (
              <div key={n} onClick={() => setOff({ ...off, [n]: !off[n] })} onMouseEnter={() => setHov(n)} onMouseLeave={() => setHov(null)} style={{ fontSize: 9, color: '#4b5563', cursor: 'pointer', margin: '5px 0', display: 'flex', alignItems: 'center', gap: 5, opacity: off[n] ? 0.35 : 1, textDecoration: off[n] ? 'line-through' : 'none' }}>
                <span style={{ width: 6, height: 10, borderRadius: 3, background: c }} />{n}
              </div>))}</div>
          </div>
        </Card>
        <Card title="Payment Status Distribution by Outstanding Amount"><Bars data={PAY} max={50} fill="#fbe9da" stroke="#f97316" unit="₹" ticks={[0, 10, 20, 30, 40, 50]} /></Card>
      </div>
    </div>
  );
}
