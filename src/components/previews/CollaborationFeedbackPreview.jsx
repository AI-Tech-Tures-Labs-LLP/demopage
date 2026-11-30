import { useState } from 'react';
import { Check, X } from 'lucide-react';

const INITIAL = [
  { id: 1, title: 'Order Approved: SO2606086', body: "Your order for 'Customer' has been approved by Deepa Krishnamurthy. You can proceed with delivery.", time: '17 Jun, 06:28 am', kind: 'Orders' },
  { id: 2, title: 'Order Approved: SO1F577370C55', body: "Your order for 'Tanishq Marathahalli' has been approved by Deepa Krishnamurthy. You can proceed with delivery.", time: '2 Jun, 12:49 pm', kind: 'Orders' },
  { id: 3, title: 'New Lead Assigned: Tanishq Marathahalli', body: "You have been assigned a new lead 'Tanishq Marathahalli' by Deepa Krishnamurthy. Please review and take action.", time: '2 Jun, 07:40 am', kind: 'Leads' },
  { id: 4, title: 'Lead Reassigned: Tanishq Phoenix Velachery', body: "Lead 'Tanishq Phoenix Velachery' has been reassigned to you by Deepa Krishnamurthy. Reason: assigning hunter from Chennai", time: '2 Jun, 07:39 am', kind: 'Leads' },
  { id: 5, title: 'Order Rejected: SO24121906676', body: "Your order for 'Lalitha Jewellery Chrompet' has been rejected by Deepa Krishnamurthy. Reason: price mismatch", time: '1 Jun, 12:16 pm', kind: 'Orders' },
];

export default function CollaborationFeedbackPreview() {
  const [items, setItems] = useState(INITIAL.map((n) => ({ ...n, read: false })));
  const [filter, setFilter] = useState('All');
  const [hover, setHover] = useState(null);

  const unread = items.filter((n) => !n.read).length;
  const shown = items.filter((n) => filter === 'All' || n.kind === filter);
  const toggle = (id) => setItems((l) => l.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  const dismiss = (id) => setItems((l) => l.filter((n) => n.id !== id));
  const btn = (active) => ({ fontSize: 11, padding: '5px 12px', borderRadius: 999, cursor: 'pointer', border: '1px solid ' + (active ? '#f59e0b' : '#e5e7eb'), background: active ? '#fff4e0' : '#fff', color: active ? '#b45309' : '#4b5563', fontWeight: 600 });

  return (
    <div style={{ width: '100%', height: '100%', overflow: 'auto', background: '#f1f1f1', boxSizing: 'border-box', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ background: '#fff', padding: '12px 16px', borderBottom: '1px solid #e5e5e5', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#3f3f46' }}>Notifications ({unread})</div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['All', 'Orders', 'Leads'].map((f) => <button key={f} onClick={() => setFilter(f)} style={btn(filter === f)}>{f}</button>)}
          <button onClick={() => setItems((l) => l.map((n) => ({ ...n, read: true })))} style={btn(false)}>Mark all read</button>
        </div>
      </div>
      <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 720, marginLeft: 'auto' }}>
        {shown.length === 0 && <div style={{ textAlign: 'center', color: '#9ca3af', fontSize: 12, padding: 30 }}>No notifications</div>}
        {shown.map((n) => (
          <div key={n.id} onClick={() => toggle(n.id)} onMouseEnter={() => setHover(n.id)} onMouseLeave={() => setHover(null)}
            style={{ background: '#fff', borderLeft: '3px solid #f59e0b', borderRadius: 14, padding: '12px 14px 12px 16px', cursor: 'pointer', opacity: n.read ? 0.65 : 1, boxShadow: hover === n.id ? '0 4px 14px rgba(0,0,0,0.12)' : '0 1px 4px rgba(0,0,0,0.06)', transform: hover === n.id ? 'translateY(-1px)' : 'none', transition: 'all .15s' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: n.read ? '#d1d5db' : '#52525b', flexShrink: 0 }} />
              <div style={{ flex: 1, fontSize: 13, fontWeight: n.read ? 500 : 700, color: '#3f3f46' }}>{n.title}</div>
              <span style={{ fontSize: 9, fontWeight: 700, color: '#52525b', background: '#f1f1f1', padding: '3px 9px', borderRadius: 999 }}>INFO</span>
              {hover === n.id && (
                <>
                  <span title="Toggle read" style={{ color: '#16a34a', display: 'grid' }}><Check size={14} /></span>
                  <span title="Dismiss" onClick={(e) => { e.stopPropagation(); dismiss(n.id); }} style={{ color: '#9ca3af', display: 'grid' }}><X size={14} /></span>
                </>
              )}
            </div>
            <div style={{ fontSize: 11.5, color: '#6b7280', margin: '5px 0 5px 18px', lineHeight: 1.45 }}>{n.body}</div>
            <div style={{ fontSize: 10, color: '#9ca3af', marginLeft: 18 }}>{n.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
