import { Fragment, useMemo, useState } from 'react';
import { Siren, IndianRupee, Shield, Clock, Users, ListChecks, ChevronRight, ChevronLeft, Check } from 'lucide-react';

const INCIDENTS = [
  { id: 'MGR-002', p: 'P1', type: 'Strategic Account Risk', title: 'Strategic Account Risk Drift', sev: 'HIGH', status: 'Active', val: 5.61, open: '10d ago', people: ['Asha R.', 'Vikram S.'], tasks: ['Review top 10 at-risk accounts', 'Schedule exec calls with key customers', 'Reprice contracts nearing renewal', 'Publish weekly risk summary'] },
  { id: 'REV-001', p: 'P1', type: 'Revenue Leakage', title: 'Revenue Leakage Drift', sev: 'HIGH', status: 'Active', val: 12.3, open: '14d ago', people: ['Meera K.'], tasks: ['Audit discount overrides', 'Reconcile invoices vs dispatch', 'Close approval loopholes'] },
  { id: 'MGN-004', p: 'P2', type: 'Margin Governance', title: 'Margin & Pricing Governance Drift', sev: 'MEDIUM', status: 'Resolved', val: 0.64, open: '21d ago', people: ['Dev P.'], tasks: ['Freeze price list changes', 'Roll back SKU overrides'] },
];
const TABS = ['Active', 'Resolved', 'All'];
const cr = (v) => (v >= 1 ? `₹${v.toFixed(2)} Cr` : `₹${(v * 100).toFixed(1)} L`);
const accent = '#f0922b';

export default function CommandCenterPreview() {
  const [filter, setFilter] = useState('Active');
  const [view, setView] = useState(null);
  const [done, setDone] = useState({});
  const [resolved, setResolved] = useState({});
  const [hover, setHover] = useState(null);

  const list = INCIDENTS.map((i) => (resolved[i.id] ? { ...i, status: 'Resolved' } : i));
  const shown = useMemo(() => list.filter((i) => filter === 'All' || i.status === filter), [filter, resolved]);
  const active = list.filter((i) => i.status === 'Active');
  const total = active.reduce((s, i) => s + i.val, 0);
  const doneCount = (i) => i.tasks.filter((_, n) => done[i.id + n]).length;
  const openTasks = active.reduce((s, i) => s + i.tasks.length - doneCount(i), 0);
  const allTasks = active.reduce((s, i) => s + i.tasks.length, 0);
  const inc = list.find((i) => i.id === view);

  const box = { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 18 };
  const pill = (c, bg, bd) => ({ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 8, color: c, background: bg, border: `1px solid ${bd}`, display: 'inline-flex', alignItems: 'center', gap: 4 });
  const stat = (v, l, Icon, sub) => (
    <div><div style={{ fontSize: 20, fontWeight: 700 }}>{v}{sub && <span style={{ fontSize: 12, color: '#6b7280', fontWeight: 400 }}>{sub}</span>}</div>
      <div style={{ fontSize: 10, color: '#6b7280', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: 4 }}><Icon size={11} />{l}</div></div>);

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#f5f5f5', boxSizing: 'border-box', padding: 18, fontFamily: 'Inter, system-ui, sans-serif', color: '#2b2b2b' }}>
      {inc ? (
        <div>
          <button onClick={() => setView(null)} style={{ border: 0, background: 'none', color: accent, cursor: 'pointer', fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 2, marginBottom: 10 }}><ChevronLeft size={14} />Back to War Room</button>
          <div style={{ ...box, padding: 16 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={pill('#92400e', '#fef3c7', '#fde68a')}>{inc.p}</span>
              <span style={pill('#b91c1c', '#fef2f2', '#fca5a5')}>{inc.type}</span>
              <span style={{ marginLeft: 'auto', ...pill(inc.status === 'Active' ? '#b91c1c' : '#047857', inc.status === 'Active' ? '#fee2e2' : '#d1fae5', 'transparent') }}>{inc.status}</span>
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, margin: '10px 0' }}>{inc.title}</div>
            <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap', borderTop: '1px solid #e5e7eb', paddingTop: 12 }}>
              {stat(cr(inc.val), 'AT RISK', IndianRupee)}{stat(inc.people.length, 'ON IT', Users)}{stat(doneCount(inc), 'TASKS DONE', ListChecks, '/' + inc.tasks.length)}
            </div>
            <div style={{ height: 6, background: '#eee', borderRadius: 3, margin: '14px 0' }}><div style={{ height: 6, borderRadius: 3, background: accent, width: `${(doneCount(inc) / inc.tasks.length) * 100}%`, transition: 'width .3s' }} /></div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', color: '#6b7280', marginBottom: 6 }}>TASK BOARD</div>
            {inc.tasks.map((t, n) => {
              const k = inc.id + n;
              return (
                <label key={k} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '9px 10px', border: '1px solid #eee', borderRadius: 10, marginBottom: 6, cursor: 'pointer', background: done[k] ? '#f9fafb' : '#fff' }}>
                  <span onClick={() => setDone({ ...done, [k]: !done[k] })} style={{ width: 18, height: 18, borderRadius: 5, border: `2px solid ${done[k] ? accent : '#d1d5db'}`, background: done[k] ? accent : '#fff', display: 'grid', placeItems: 'center' }}>{done[k] && <Check size={12} color="#fff" />}</span>
                  <span onClick={() => setDone({ ...done, [k]: !done[k] })} style={{ fontSize: 13, textDecoration: done[k] ? 'line-through' : 'none', color: done[k] ? '#9ca3af' : '#2b2b2b' }}>{t}</span>
                </label>);
            })}
            <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
              {inc.people.map((p) => <span key={p} style={pill('#374151', '#f3f4f6', '#e5e7eb')}><Users size={10} />{p}</span>)}
            </div>
            {inc.status === 'Active' && <button onClick={() => { setResolved({ ...resolved, [inc.id]: true }); setView(null); }} style={{ marginTop: 14, background: accent, color: '#fff', border: 0, borderRadius: 8, padding: '8px 14px', fontWeight: 600, cursor: 'pointer', fontSize: 12 }}>Mark resolved</button>}
          </div>
        </div>
      ) : (<>
        <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.02em' }}>War Room</div>
        <div style={{ fontSize: 13, color: '#777', margin: '6px 0 18px' }}>Active incidents under coordinated response — assign people, run the task board, chat, and resolve with AI support</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: 16, marginBottom: 24 }}>
          {[[Siren, 'ACTIVE INCIDENTS', active.length, `${list.length - active.length} resolved`], [IndianRupee, 'VALUE AT RISK', cr(total), 'across active war rooms'], [ListChecks, 'OPEN TASKS', openTasks, `of ${allTasks} on active rooms`]].map(([Ic, l, v, s]) => (
            <div key={l} style={{ ...box, padding: 18 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: '#f3f4f6', display: 'grid', placeItems: 'center', color: '#6b7280' }}><Ic size={16} /></div>
              <div style={{ fontSize: 11, letterSpacing: '0.08em', color: '#6b7280', fontWeight: 600, margin: '12px 0 4px' }}>{l}</div>
              <div style={{ fontSize: 30, fontWeight: 700 }}>{v}</div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>{s}</div>
            </div>))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Shield size={16} />
          <b style={{ fontSize: 14, letterSpacing: '0.04em' }}>{filter.toUpperCase()}</b>
          <span style={{ fontSize: 11, border: '1px solid #e5e7eb', borderRadius: 10, padding: '1px 7px', color: '#6b7280' }}>{shown.length}</span>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
            {TABS.map((t) => <button key={t} onClick={() => setFilter(t)} style={{ border: '1px solid ' + (filter === t ? accent : '#e5e7eb'), background: filter === t ? '#fff4e5' : '#fff', color: filter === t ? '#b45f0a' : '#4b5563', borderRadius: 14, padding: '3px 11px', fontSize: 11, cursor: 'pointer' }}>{t}</button>)}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 16 }}>
          {shown.map((i) => (
            <Fragment key={i.id}>
              <div onMouseEnter={() => setHover(i.id)} onMouseLeave={() => setHover(null)} style={{ ...box, borderRadius: 20, padding: 18, borderLeft: `5px solid ${i.status === 'Active' ? '#dc2626' : '#10b981'}`, boxShadow: hover === i.id ? '0 6px 18px rgba(0,0,0,.08)' : 'none', transition: 'box-shadow .2s' }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={pill('#92400e', '#fef3c7', '#fde68a')}>{i.p}</span>
                  <span style={pill('#b91c1c', '#fef2f2', '#fca5a5')}>{i.type}</span>
                  <span style={{ marginLeft: 'auto', ...pill(i.status === 'Active' ? '#b91c1c' : '#047857', i.status === 'Active' ? '#fee2e2' : '#d1fae5', 'transparent') }}>{i.status === 'Active' && <Siren size={11} />}{i.status}</span>
                </div>
                <div style={{ fontSize: 17, fontWeight: 700, margin: '12px 0' }}>{i.title}</div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 12, paddingBottom: 12, borderBottom: '1px solid #e5e7eb', flexWrap: 'wrap' }}>
                  <span style={pill('#b45309', '#fef3c7', 'transparent')}>● {i.sev}</span>
                  <b style={{ fontSize: 11, letterSpacing: '0.04em' }}>IN PROGRESS</b>
                  <span style={{ color: '#6b7280', display: 'flex', gap: 4, alignItems: 'center' }}><Clock size={12} />23 Feb → 09 Mar</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
                  {stat(cr(i.val), 'AT RISK', IndianRupee)}{stat(i.people.length, 'ON IT', Users)}{stat(`${i.tasks.length - doneCount(i)}`, 'OPEN TASKS', ListChecks, '/' + i.tasks.length)}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontSize: 12, color: '#6b7280' }}>
                  <span>opened {i.open} · {i.id}</span>
                  <button onClick={() => setView(i.id)} style={{ border: 0, background: 'none', color: accent, fontWeight: 700, cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center' }}>Enter<ChevronRight size={14} /></button>
                </div>
              </div>
            </Fragment>))}
        </div>
      </>)}
    </div>
  );
}
