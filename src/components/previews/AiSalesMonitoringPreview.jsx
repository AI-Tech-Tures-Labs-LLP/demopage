import { useMemo, useState } from 'react';
import { Calendar, AlertTriangle, Clock, CheckCircle2, User, Map, MapPin } from 'lucide-react';

const ITEMS = [
  { n: 'Nakshatra Jewels Chandkheda', h: 'Raj Desai', t: 'Ahmedabad North Territory', c: 'Ahmedabad', o: 'CATALOG_SHARED', bar: '#f5a02b', date: '2026-02-25' },
  { n: 'Kalyan Jewellers Porur', h: 'Divya Krishnan', t: 'Chennai North Territory', c: 'Chennai', o: 'NO_REQUIREMENT_NOW', bar: '#9ca3af', date: '2026-02-25' },
  { n: 'Orra Fine Jewellery World Trade Park', h: 'Amit Verma', t: 'Jaipur South Territory', c: 'Jaipur', o: 'CATALOG_SHARED', bar: '#f5a02b', date: '2026-02-25' },
  { n: 'Senco Gold New Market', h: 'Susmita Das', t: 'Kolkata North Territory', c: 'Kolkata', o: 'PRICE_DISCUSSION', bar: '#f5a02b', date: '2026-02-25' },
  { n: 'Waman Hari Pethe Sons', h: 'Siddharth Mehta', t: 'Mumbai South Territory', c: 'Mumbai', o: 'FOLLOWUP_REQUIRED', bar: '#f5a02b', date: '2026-02-25' },
];
const TABS = [['All', Calendar], ['Overdue', AlertTriangle], ['Today', Clock], ['Upcoming', CheckCircle2]];
const TOTAL = 5656;

export default function AiSalesMonitoringPreview() {
  const [tab, setTab] = useState('All');
  const [done, setDone] = useState({});
  const [hover, setHover] = useState(null);
  const [outcome, setOutcome] = useState(null);

  const counts = { All: TOTAL, Overdue: TOTAL, Today: 0, Upcoming: 0 };
  const rows = useMemo(() => (tab === 'Today' || tab === 'Upcoming' ? [] : ITEMS.filter((i) => (!outcome || i.o === outcome))), [tab, outcome]);
  const pending = rows.filter((r) => !done[r.n]);

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#f3f3f3', padding: 16, boxSizing: 'border-box', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ fontSize: 24, fontWeight: 700, color: '#1a1a1a' }}>Follow-up Calendar</div>
      <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>Scheduled follow-ups from visit logs</div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        {TABS.map(([k, Icon]) => {
          const on = tab === k;
          return (
            <button key={k} onClick={() => setTab(k)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, padding: '7px 14px', borderRadius: 999, cursor: 'pointer',
              border: `1px solid ${on ? '#f5a02b' : '#e5e7eb'}`, background: on ? '#fdeedd' : '#fff', color: on ? '#e58a1a' : '#6b7280' }}>
              <Icon size={13} />{k} <b>{counts[k]}</b>
            </button>
          );
        })}
      </div>

      <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        Showing {rows.length ? `61–${60 + rows.length}` : '0'} of {counts[tab]} follow-ups
        {outcome && <button onClick={() => setOutcome(null)} style={{ fontSize: 10, border: '1px solid #fca5a5', background: '#fff', color: '#dc2626', borderRadius: 999, padding: '2px 8px', cursor: 'pointer' }}>{outcome} ✕</button>}
      </div>

      {rows.length === 0 ? (
        <div style={{ background: '#fff', borderRadius: 12, padding: 30, textAlign: 'center', color: '#9ca3af', fontSize: 12 }}>No follow-ups in this view</div>
      ) : (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff0f0', border: '1px solid #fca5a5', borderRadius: 10, padding: '10px 14px', marginBottom: 8, color: '#e53e3e', fontWeight: 600, fontSize: 14 }}>
            <AlertTriangle size={15} />Wed, 25 Feb, 2026
            <span style={{ fontSize: 10, fontWeight: 700, background: '#fde2e2', padding: '3px 8px', borderRadius: 999 }}>{tab === 'All' || tab === 'Overdue' ? 'OVERDUE' : ''}</span>
            <span style={{ marginLeft: 'auto', fontSize: 11, color: '#6b7280', fontWeight: 500 }}>{pending.length} pending</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {rows.map((r) => (
              <div key={r.n} onMouseEnter={() => setHover(r.n)} onMouseLeave={() => setHover(null)}
                style={{ display: 'flex', alignItems: 'center', gap: 12, background: '#fff', border: '1px solid #fca5a5', borderRadius: 12, padding: '12px 14px', opacity: done[r.n] ? 0.5 : 1,
                  boxShadow: hover === r.n ? '0 3px 10px rgba(0,0,0,.1)' : 'none', transition: 'box-shadow .15s' }}>
                <div style={{ width: 4, alignSelf: 'stretch', borderRadius: 4, background: r.bar }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#111', textDecoration: done[r.n] ? 'line-through' : 'none' }}>{r.n}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: 11, color: '#6b7280', margin: '4px 0' }}>
                    <span style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}><User size={11} color="#4c1d95" />{r.h}</span>
                    <span style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}><Map size={11} />{r.t}</span>
                    <span style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}><MapPin size={11} color="#e11d48" />{r.c}</span>
                  </div>
                  <div style={{ fontSize: 11, color: '#6b7280' }}>Last visit outcome:{' '}
                    <span onClick={() => setOutcome(outcome === r.o ? null : r.o)} title="Filter by outcome" style={{ color: '#f5a02b', fontWeight: 600, cursor: 'pointer' }}>{r.o}</span>
                  </div>
                </div>
                <button onClick={() => setDone({ ...done, [r.n]: !done[r.n] })}
                  style={{ fontSize: 10, fontWeight: 600, padding: '5px 10px', borderRadius: 8, cursor: 'pointer', border: '1px solid #e5e7eb', background: done[r.n] ? '#d1fae5' : '#fff', color: done[r.n] ? '#065f46' : '#6b7280' }}>
                  {done[r.n] ? 'Done ✓' : 'Mark done'}
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
