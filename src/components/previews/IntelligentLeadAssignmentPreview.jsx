import { useState } from 'react';
import { Home, ChevronRight, X, Plus, Minus } from 'lucide-react';

const LAYERS = [
  ['Territories', '#f59e0b'], ['Stores', '#0f766e'], ['Leads', '#10b981'],
  ['Hunters', '#7c3aed'], ['Heatmap', '#9ca3af'], ['Routes', '#9ca3af'],
];
const PINS = [
  { id: 1, kind: 'L', layer: 'Leads', x: 50, y: 62, name: 'Tanishq Ambience Mall', loc: 'Gurugram · Sector 14', stage: 'QUALIFIED', priority: 'LOW', hunter: 'Divya Krishnan', cat: 'Bridal Sets, Mangalsutra' },
  { id: 2, kind: 'S', layer: 'Stores', x: 53, y: 66, name: 'Kalyan Jewellers Wardha', loc: 'Wardha · Civil Lines', stage: 'ACTIVE', priority: 'HIGH', hunter: 'Raj Desai', cat: 'Gold Coins, Necklaces' },
  { id: 3, kind: 'L', layer: 'Leads', x: 60, y: 68, name: 'Senco Gold Hinganghat', loc: 'Hinganghat · Main Road', stage: 'NEGOTIATION', priority: 'MEDIUM', hunter: 'Amit Verma', cat: 'Diamond Rings' },
  { id: 4, kind: 'L', layer: 'Leads', x: 50, y: 76, name: 'Malabar Gold Yavatmal', loc: 'Yavatmal · Station Rd', stage: 'QUALIFIED', priority: 'LOW', hunter: 'Susmita Das', cat: 'Bangles, Chains' },
];
const HUNTERS = ['Divya Krishnan', 'Raj Desai', 'Amit Verma', 'Susmita Das', 'Siddharth Mehta'];
const LABELS = [['Amravati', 36, 40, 15], ['Akola', 22, 62, 14], ['Wardha', 58, 58, 11], ['Yavatmal', 46, 72, 11], ['Chandrapur', 70, 82, 11], ['Betul', 40, 18, 11], ['Khandwa', 8, 26, 10], ['Adilabad', 52, 92, 10]];
const STAGE_COL = { QUALIFIED: '#c2850c', ACTIVE: '#047857', NEGOTIATION: '#b45309' };

const chip = (on, c) => ({ fontSize: 11, fontWeight: 600, padding: '5px 12px', borderRadius: 999, cursor: 'pointer', background: '#fff', border: `2px solid ${on ? c : '#d1d5db'}`, color: on ? c : '#9ca3af', display: 'inline-flex', alignItems: 'center', gap: 5 });
const sel = { fontSize: 11, padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: 8, background: '#fff', color: '#6b7280' };

export default function IntelligentLeadAssignmentPreview() {
  const [on, setOn] = useState({ Territories: true, Stores: true, Leads: true, Hunters: true, Heatmap: false, Routes: false });
  const [region, setRegion] = useState('All Regions');
  const [city, setCity] = useState('All Cities');
  const [sel1, setSel1] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [hunters, setHunters] = useState({ 1: 'Divya Krishnan' });
  const [reassigning, setReassigning] = useState(false);
  const [toast, setToast] = useState('');

  const pin = PINS.find((p) => p.id === sel1);
  const visible = PINS.filter((p) => on[p.layer]);
  const fire = (m) => { setToast(m); setTimeout(() => setToast(''), 1800); };

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#fff', boxSizing: 'border-box', fontFamily: 'Inter, system-ui, sans-serif', minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderBottom: '1px solid #e5e7eb', fontSize: 13, fontWeight: 600, color: '#111827' }}>
        <Home size={14} color="#6b7280" /><ChevronRight size={12} color="#6b7280" />Territories
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px' }}>
        <button onClick={() => fire('Back to list (demo)')} style={{ fontSize: 11, padding: '5px 10px', border: '1px solid #e5e7eb', borderRadius: 8, background: '#f9fafb', cursor: 'pointer' }}>← List</button>
        <div style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Territory Map</div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '10px 14px', background: '#f8fafc', borderTop: '1px solid #e5e7eb', alignItems: 'center' }}>
        {LAYERS.map(([n, c]) => (
          <button key={n} onClick={() => setOn({ ...on, [n]: !on[n] })} style={chip(on[n], c)}>
            <span style={{ width: 8, height: 8, borderRadius: 8, background: on[n] ? c : '#d1d5db' }} />{n}
          </button>
        ))}
        <select value={region} onChange={(e) => setRegion(e.target.value)} style={sel}>{['All Regions', 'North', 'South', 'West', 'Central'].map((r) => <option key={r}>{r}</option>)}</select>
        <select value={city} onChange={(e) => setCity(e.target.value)} style={sel}>{['All Cities', 'Gurugram', 'Wardha', 'Yavatmal'].map((r) => <option key={r}>{r}</option>)}</select>
      </div>

      <div style={{ position: 'relative', height: 440, overflow: 'hidden', background: '#efeae0' }} onClick={() => setSel1(null)}>
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '55% 65%', transition: 'transform .25s' }}>
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
            <path d="M0 15 L25 5 L45 18 L30 35 L8 40 Z" fill="#cfe0b6" /><path d="M10 30 L45 28 L50 45 L20 52 Z" fill="#b9d3a0" />
            <path d="M70 55 L100 45 L100 100 L75 95 Z" fill="#cfe0b6" /><path d="M10 80 L35 70 L50 88 L25 100 L0 100 Z" fill="#dbe7c6" />
            <path d="M0 95 Q30 75 50 70 T100 60" stroke="#e57f6a" strokeWidth=".5" fill="none" />
            <path d="M0 55 Q20 60 35 65 T60 70 T90 90" stroke="#9a9a9a" strokeWidth=".25" fill="none" />
            <path d="M25 0 L30 40 L22 70 M60 20 L55 60 L65 100" stroke="#f0c9a0" strokeWidth=".3" fill="none" />
            {on.Heatmap && <circle cx="52" cy="68" r="14" fill="rgba(239,68,68,.25)" />}
            {on.Routes && <path d="M50 62 L53 66 L60 68 L50 76" stroke="#7c3aed" strokeWidth=".4" strokeDasharray="1 1" fill="none" />}
            {on.Territories && <rect x="46" y="58" width="16" height="22" fill="rgba(239,68,68,.12)" stroke="#ef6b60" strokeWidth=".4" strokeDasharray="1.5 1" />}
          </svg>
          {LABELS.map(([t, x, y, s]) => <div key={t} style={{ position: 'absolute', left: x + '%', top: y + '%', fontSize: s, color: '#444', whiteSpace: 'nowrap' }}>{t}</div>)}
          {visible.map((p) => (
            <div key={p.id} onClick={(e) => { e.stopPropagation(); setSel1(p.id); setReassigning(false); }}
              style={{ position: 'absolute', left: p.x + '%', top: p.y + '%', transform: 'translate(-50%,-100%)', cursor: 'pointer', zIndex: sel1 === p.id ? 5 : 1 }}>
              <svg width="30" height="38" viewBox="0 0 30 38"><path d="M15 37 C3 22 1 18 1 13 A14 14 0 0 1 29 13 C29 18 27 22 15 37Z" fill={p.kind === 'S' ? '#b91c1c' : '#d97706'} stroke="#fff" strokeWidth="1.5" /><text x="15" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">{p.kind}</text></svg>
            </div>
          ))}
        </div>
        <div style={{ position: 'absolute', left: 10, top: 10, background: '#fff', borderRadius: 6, boxShadow: '0 1px 4px rgba(0,0,0,.3)', display: 'flex', flexDirection: 'column' }}>
          <button onClick={(e) => { e.stopPropagation(); setZoom(Math.min(2, zoom + 0.25)); }} style={{ border: 0, background: 'none', padding: 8, cursor: 'pointer' }}><Plus size={16} /></button>
          <button onClick={(e) => { e.stopPropagation(); setZoom(Math.max(0.75, zoom - 0.25)); }} style={{ border: 0, borderTop: '1px solid #e5e7eb', background: 'none', padding: 8, cursor: 'pointer' }}><Minus size={16} /></button>
        </div>
        {pin && (
          <div onClick={(e) => e.stopPropagation()} style={{ position: 'absolute', left: '50%', top: 12, transform: 'translateX(-50%)', width: 300, maxWidth: '90%', background: '#fff', borderRadius: 14, boxShadow: '0 8px 30px rgba(0,0,0,.25)', padding: 16, boxSizing: 'border-box', zIndex: 10 }}>
            <X size={14} onClick={() => setSel1(null)} style={{ position: 'absolute', right: 10, top: 10, cursor: 'pointer' }} />
            <div style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>{pin.name}</div>
            <div style={{ fontSize: 12, color: '#6b7280', paddingBottom: 10, borderBottom: '1px solid #eee' }}>{pin.loc}</div>
            <div style={{ display: 'flex', gap: 30, marginTop: 10 }}>
              <div><div style={lbl}>STAGE</div><div style={{ fontWeight: 700, fontSize: 13, color: STAGE_COL[pin.stage] }}>{pin.stage}</div></div>
              <div><div style={lbl}>PRIORITY</div><div style={{ fontWeight: 700, fontSize: 13 }}>{pin.priority}</div></div>
            </div>
            <div style={{ ...lbl, marginTop: 8 }}>HUNTER</div>
            {reassigning
              ? <select autoFocus value={hunters[pin.id] || pin.hunter} onChange={(e) => { setHunters({ ...hunters, [pin.id]: e.target.value }); setReassigning(false); fire('Reassigned to ' + e.target.value); }} style={sel}>{HUNTERS.map((h) => <option key={h}>{h}</option>)}</select>
              : <div style={{ fontWeight: 600, fontSize: 13 }}>{hunters[pin.id] || pin.hunter}</div>}
            <div style={{ ...lbl, marginTop: 8 }}>CATEGORY</div>
            <div style={{ fontSize: 12, paddingBottom: 10, borderBottom: '1px solid #eee' }}>{pin.cat}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
              <span onClick={() => fire('Opening lead (demo)')} style={{ color: '#2563eb', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>View lead →</span>
              <button onClick={() => setReassigning(!reassigning)} style={{ background: '#7c3aed', color: '#fff', border: 0, borderRadius: 6, padding: '7px 12px', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>Reassign Hunter</button>
            </div>
          </div>
        )}
        {toast && <div style={{ position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)', background: '#111827', color: '#fff', fontSize: 11, padding: '6px 12px', borderRadius: 999, zIndex: 20 }}>{toast}</div>}
      </div>
    </div>
  );
}
const lbl = { fontSize: 10, letterSpacing: '0.06em', color: '#9ca3af' };
