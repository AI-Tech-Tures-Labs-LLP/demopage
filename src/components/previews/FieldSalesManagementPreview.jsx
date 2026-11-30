import { useMemo, useState } from 'react';
import { Search, MapPin } from 'lucide-react';

const LEADS = [
  { n: 'Tanishq Adyar', id: 'CUS-042', city: 'Chennai', c: 'Thilaga Rajan', p: '9840033003', s: 'ACTIVE_CUSTOMER', col: '#fef3c7' },
  { n: 'Malabar Gold Velachery', id: 'CUS-043', city: 'Chennai', c: 'Manoj Menon', p: '9840044004', s: 'ACTIVE_CUSTOMER', col: '#dbeafe' },
  { n: 'NAC Jewellers Mylapore', id: 'CUS-044', city: 'Chennai', c: 'N A Chidambaram', p: '9840055005', s: 'ACTIVE_CUSTOMER', col: '#d1fae5' },
  { n: 'Senco Gold Tambaram', id: 'CUS-049', city: 'Chennai', c: 'Santanu Sen', p: '9840010010', s: 'ACTIVE_CUSTOMER', col: '#ede9fe' },
  { n: 'Lalitha Jewellery Chrompet', id: 'CUS-050', city: 'Chennai', c: 'Lalitha Krishnan', p: '9840021001', s: 'ACTIVE_CUSTOMER', col: '#ffedd5' },
  { n: 'Tanishq Sector 18 Noida', id: 'LEAD-0006', city: 'Noida', c: 'Tushar Sharma', p: '9810056006', s: 'NEGOTIATION', col: '#fef3c7' },
];
const BADGE = { ACTIVE_CUSTOMER: { background: '#d1fae5', color: '#065f46' }, NEGOTIATION: { background: '#fef3c7', color: '#92400e' } };

export default function FieldSalesManagementPreview() {
  const [q, setQ] = useState('');
  const [visited, setVisited] = useState({});
  const [open, setOpen] = useState(null);

  const rows = useMemo(() => LEADS.filter((l) => (l.n + l.id + l.city + l.c).toLowerCase().includes(q.trim().toLowerCase())), [q]);
  const visitedCount = Object.values(visited).filter(Boolean).length;

  const stat = (v, l) => (
    <div style={{ flex: 1, background: '#fff', borderRadius: 16, padding: '14px 8px', textAlign: 'center', boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
      <div style={{ fontSize: 26, fontWeight: 700, color: '#4b4b4b' }}>{v}</div>
      <div style={{ fontSize: 12, color: '#9ca3af', fontWeight: 500 }}>{l}</div>
    </div>
  );

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#f1f1f1', padding: 14, boxSizing: 'border-box', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ display: 'flex', gap: 12, marginBottom: 14, maxWidth: 520 }}>
        {stat(LEADS.length + 9, 'Total Leads')}
        {stat(visitedCount, 'Visited Today')}
      </div>
      <div style={{ position: 'relative', marginBottom: 14 }}>
        <Search size={15} color="#9ca3af" style={{ position: 'absolute', left: 14, top: 12 }} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search leads..."
          style={{ width: '100%', boxSizing: 'border-box', padding: '11px 14px 11px 38px', border: 0, borderRadius: 14, fontSize: 13, background: '#fff', outline: 'none' }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
        {rows.length === 0 && <div style={{ gridColumn: '1/-1', textAlign: 'center', color: '#9ca3af', fontSize: 12, padding: 24 }}>No leads match your search</div>}
        {rows.map((l) => (
          <div key={l.id} style={{ background: '#fff', borderRadius: 18, padding: 14, boxShadow: open === l.id ? '0 4px 14px rgba(224,145,50,.3)' : '0 1px 3px rgba(0,0,0,.05)', transition: 'box-shadow .2s' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: l.col, display: 'grid', placeItems: 'center', fontWeight: 700, color: '#4b4b4b' }}>{l.n[0]}</div>
              <span style={{ ...BADGE[l.s], fontSize: 9, fontWeight: 700, padding: '3px 8px', borderRadius: 999 }}>{visited[l.id] ? 'VISITED' : l.s}</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#4b4b4b', marginTop: 8 }}>{l.n}</div>
            <div style={{ fontSize: 11, color: '#9ca3af' }}>{l.id}</div>
            <div style={{ fontSize: 11, color: '#6b7280', display: 'flex', alignItems: 'center', gap: 4, paddingBottom: 8, borderBottom: '1px solid #eee' }}><MapPin size={11} color="#e11d48" />{l.city}</div>
            <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 8, lineHeight: 1.7 }}>Contact: <span style={{ color: '#4b4b4b' }}>{l.c}</span><br />Phone: <span style={{ color: '#4b4b4b' }}>{l.p}</span></div>
            {open === l.id && (
              <button onClick={() => setVisited({ ...visited, [l.id]: !visited[l.id] })}
                style={{ width: '100%', marginTop: 8, padding: 6, fontSize: 11, borderRadius: 8, border: '1px solid #e09132', background: visited[l.id] ? '#e09132' : '#fff', color: visited[l.id] ? '#fff' : '#e09132', cursor: 'pointer', fontWeight: 600 }}>
                {visited[l.id] ? 'Visit logged ✓' : 'Log visit today'}
              </button>
            )}
            <button onClick={() => setOpen(open === l.id ? null : l.id)}
              style={{ width: '100%', marginTop: 10, padding: '9px 0', border: 0, borderRadius: 999, background: 'linear-gradient(90deg,#dd8b2d,#f4d27c)', color: '#fff', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>
              {open === l.id ? 'Hide Details' : 'View Details'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
