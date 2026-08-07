import { useState } from 'react'
import Sidebar from '../components/Sidebar.jsx'
import Topbar from '../components/Topbar.jsx'

const THUMBS = [
  'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=56&h=56&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1570129477492-45c003dc62c5?w=56&h=56&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=56&h=56&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=56&h=56&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1581362072978-14998d01fdaa?w=56&h=56&fit=crop&auto=format',
]

const ALL = [
  { id: 'MMM-2024-0123', title: 'Train delay at Andheri station',           desc: '15–20 min delays on westbound services since morning peak with no announcements.', transport: 'Metro', line: 'Line 1', priority: 'High',   pct: 72, status: 'Under Investigation', date: '21 May 2024', time: '10:24 AM', t: 0 },
  { id: 'MMM-2024-0110', title: 'Broken handrail at Borivali platform',     desc: 'Handrail near Gate 3 fully detached — fall risk for elderly passengers.', transport: 'Metro', line: 'Line 2A', priority: 'Medium', pct: 48, status: 'Assigned',            date: '21 May 2024', time: '09:45 AM', t: 1 },
  { id: 'MMM-2024-0098', title: 'Unauthorized vendor inside SEEPZ station', desc: 'Vendor operating inside paid area for three days without any action taken.', transport: 'Metro', line: 'Line 3', priority: 'High',   pct: 85, status: 'Under Investigation', date: '20 May 2024', time: '06:30 PM', t: 2 },
  { id: 'MMM-2024-0076', title: 'Token vending machine out of order',       desc: 'Both machines at Azad Nagar offline since yesterday, long counter queues.', transport: 'Metro', line: 'Line 2A', priority: 'Medium', pct: 52, status: 'Assigned',            date: '20 May 2024', time: '05:10 PM', t: 3 },
  { id: 'MMM-2024-0052', title: 'Passenger harassment reported',             desc: 'Multiple female passengers report verbal harassment on late evening services.', transport: 'Metro', line: 'Line 7', priority: 'High',   pct: 91, status: 'Under Investigation', date: '19 May 2024', time: '11:30 AM', t: 4 },
  { id: 'MMM-2024-0041', title: 'Waterlogging at Cuffe Parade entrance',    desc: 'Heavy rain caused waterlogging making entrance unsafe to access.', transport: 'Metro', line: 'Line 3', priority: 'Medium', pct: 44, status: 'Assigned',            date: '19 May 2024', time: '10:05 AM', t: 0 },
  { id: 'MMM-2024-0020', title: 'PA system malfunction at Ghatkopar',       desc: 'Distorted announcements making it impossible to hear train information.', transport: 'Metro', line: 'Line 1', priority: 'Medium', pct: 38, status: 'Assigned',            date: '18 May 2024', time: '06:15 PM', t: 1 },
  { id: 'MMM-2024-0011', title: 'Insufficient lighting in tunnel section',  desc: 'Very dim lighting between Andheri (E) and Jogeshwari causing passenger anxiety.', transport: 'Metro', line: 'Line 7', priority: 'Low',    pct: 22, status: 'Under Investigation', date: '18 May 2024', time: '03:40 PM', t: 2 },
  { id: 'MMM-2024-0089', title: 'Overcrowding on Bandra–Kurla stretch',     desc: 'Coaches beyond safe capacity during evening rush on Line 2B.', transport: 'Metro', line: 'Line 2B', priority: 'High',   pct: 79, status: 'Under Investigation', date: '17 May 2024', time: '02:00 PM', t: 3 },
  { id: 'MMM-2024-0072', title: 'Graffiti on coach exterior',               desc: 'Coach exteriors defaced with graffiti multiple times this week.', transport: 'Metro', line: 'Line 1', priority: 'Low',    pct: 18, status: 'Assigned',            date: '17 May 2024', time: '11:15 AM', t: 4 },
  { id: 'MMM-2024-0063', title: 'Fire alarm false trigger at BKC',          desc: 'Alarm triggered twice this week causing passenger panic and evacuation.', transport: 'Metro', line: 'Line 3', priority: 'High',   pct: 88, status: 'Under Investigation', date: '16 May 2024', time: '09:00 AM', t: 0 },
  { id: 'MMM-2024-0055', title: 'Smart card reader failing at Malad',       desc: 'Entry gate readers intermittently failing causing boarding delays.', transport: 'Metro', line: 'Line 2A', priority: 'Medium', pct: 55, status: 'Assigned',            date: '16 May 2024', time: '08:20 AM', t: 1 },
]

const PRI = {
  High:   { text: '#dc2626', bg: '#fef2f2', dot: '#ef4444', bar: '#ef4444' },
  Medium: { text: '#d97706', bg: '#fffbeb', dot: '#f59e0b', bar: '#f59e0b' },
  Low:    { text: '#16a34a', bg: '#f0fdf4', dot: '#22c55e', bar: '#22c55e' },
}

const STA = {
  'Under Investigation': { text: '#4338ca', bg: '#eef2ff', border: '#c7d2fe' },
  'Assigned':            { text: '#1d4ed8', bg: '#eff6ff', border: '#bfdbfe' },
}

const TABS = [
  { id: 'all',    label: 'All Active',      count: 312  },
  { id: 'high',   label: 'High Priority',   count: 97   },
  { id: 'medium', label: 'Medium Priority', count: 142  },
  { id: 'low',    label: 'Low Priority',    count: 73   },
]

const TAB_CLR = {
  all:    { bg: '#e0e7ff', text: '#4f46e5' },
  high:   { bg: '#fef2f2', text: '#dc2626' },
  medium: { bg: '#fffbeb', text: '#d97706' },
  low:    { bg: '#f0fdf4', text: '#16a34a' },
}

const SEL = {
  border: '1.5px solid #e8eef6', borderRadius: 7, padding: '7px 28px 7px 10px',
  fontSize: 13, color: '#374151', background: 'white', cursor: 'pointer', outline: 'none',
  appearance: 'none',
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat', backgroundPosition: 'right 9px center',
}

function PriorityBar({ pct, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 5 }}>
      <div style={{ width: 72, height: 4, background: '#f1f5f9', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 2 }} />
      </div>
      <span style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af' }}>{pct}%</span>
    </div>
  )
}

export default function Complaints({ navigate, onLogout }) {
  const [tab, setTab] = useState('all')
  const [priFilter, setPriFilter] = useState('All Priorities')
  const [staFilter, setStaFilter] = useState('All Statuses')
  const [page, setPage] = useState(1)

  let rows = ALL
  if (tab !== 'all') rows = rows.filter(c => c.priority.toLowerCase() === tab)
  if (priFilter !== 'All Priorities') rows = rows.filter(c => c.priority === priFilter)
  if (staFilter !== 'All Statuses') rows = rows.filter(c => c.status === staFilter)

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f7fb' }}>
      <Sidebar currentPage="complaints" navigate={navigate} onLogout={onLogout} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Topbar currentPage="complaints" navigate={navigate} onLogout={onLogout} />

        <div style={{ padding: '28px 32px', flex: 1 }}>

          {/* Header */}
          <div style={{ marginBottom: 20, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: '#111827', margin: 0 }}>Complaints</h1>
              <p style={{ color: '#6b7280', margin: '3px 0 0', fontSize: 13 }}>Active and open complaints requiring attention.</p>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { label: 'Under Investigation', count: 186, text: '#4338ca', bg: '#eef2ff' },
                { label: 'Assigned',            count: 126, text: '#1d4ed8', bg: '#eff6ff' },
              ].map(({ label, count, text, bg }) => (
                <div key={label} style={{ background: bg, borderRadius: 8, padding: '6px 12px', display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ fontSize: 12, color: text, fontWeight: 500 }}>{label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: text }}>{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Filters */}
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 0.5 }}>Line</span>
              <select style={SEL}>{['All Lines','Line 1','Line 2A','Line 2B','Line 3','Line 7'].map(o=><option key={o}>{o}</option>)}</select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 0.5 }}>Priority</span>
              <select style={SEL} value={priFilter} onChange={e=>{setPriFilter(e.target.value);setPage(1)}}>{['All Priorities','High','Medium','Low'].map(o=><option key={o}>{o}</option>)}</select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 0.5 }}>Status</span>
              <select style={SEL} value={staFilter} onChange={e=>{setStaFilter(e.target.value);setPage(1)}}>{['All Statuses','Under Investigation','Assigned'].map(o=><option key={o}>{o}</option>)}</select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 0.5 }}>Date Range</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, border: '1.5px solid #e8eef6', borderRadius: 7, padding: '7px 11px', background: 'white', fontSize: 13, color: '#6b7280' }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                16 May – 21 May 2024
              </div>
            </div>
            <button onClick={()=>{setPriFilter('All Priorities');setStaFilter('All Statuses');setTab('all');setPage(1)}}
              style={{ marginTop: 18, padding: '7px 14px', borderRadius: 7, border: '1.5px solid #e8eef6', background: 'white', color: '#4f46e5', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
              Clear
            </button>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 2, borderBottom: '1px solid #e8eef6', marginBottom: 0 }}>
            {TABS.map(({ id, label, count }) => (
              <button key={id} onClick={() => { setTab(id); setPage(1) }} style={{
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '9px 16px', border: 'none', borderBottom: tab === id ? '2px solid #4f46e5' : '2px solid transparent',
                cursor: 'pointer', fontWeight: tab === id ? 600 : 400, fontSize: 13,
                background: 'transparent', color: tab === id ? '#4f46e5' : '#6b7280',
                transition: 'all 0.15s', marginBottom: -1,
              }}>
                {label}
                <span style={{ background: TAB_CLR[id].bg, color: TAB_CLR[id].text, fontWeight: 700, fontSize: 11, padding: '1px 7px', borderRadius: 10 }}>{count}</span>
              </button>
            ))}
          </div>

          {/* Table card */}
          <div style={{ background: 'white', border: '1px solid #e8eef6', borderTop: 'none', borderRadius: '0 0 12px 12px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>

            {/* Column headers */}
            <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 130px 140px 110px 52px', padding: '10px 20px', borderBottom: '1px solid #f1f5f9', background: '#fafbfd' }}>
              {['COMPLAINT', 'DESCRIPTION', 'DATE & TIME', 'PRIORITY', 'STATUS', ''].map((h, i) => (
                <div key={i} style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', letterSpacing: 0.7 }}>{h}</div>
              ))}
            </div>

            {/* Rows */}
            {rows.length === 0 ? (
              <div style={{ padding: 40, textAlign: 'center', color: '#9ca3af', fontSize: 13 }}>No complaints match the selected filters.</div>
            ) : rows.map((c) => {
              const p = PRI[c.priority]
              const s = STA[c.status] ?? { text: '#475569', bg: '#f1f5f9', border: '#e2e8f0' }
              return (
                <div key={c.id}
                  onClick={() => navigate('details', { id: c.id })}
                  style={{ display: 'grid', gridTemplateColumns: '260px 1fr 130px 140px 110px 52px', padding: '14px 20px', borderBottom: '1px solid #f8fafc', cursor: 'pointer', alignItems: 'center', transition: 'background 0.1s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  {/* Complaint ID */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                    <img src={THUMBS[c.t]} alt="" style={{ width: 44, height: 44, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#1f2937', fontFamily: 'monospace' }}>{c.id}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 3 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: p.dot }} />
                        <span style={{ fontSize: 11, color: '#9ca3af' }}>{c.transport} · {c.line}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div style={{ paddingRight: 16 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 2 }}>{c.title}</div>
                    <div style={{ fontSize: 12, color: '#9ca3af', lineHeight: 1.5, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical' }}>{c.desc}</div>
                  </div>

                  {/* Date & time */}
                  <div>
                    <div style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>{c.date}</div>
                    <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>{c.time}</div>
                  </div>

                  {/* Priority + bar */}
                  <div>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 5, background: p.bg, color: p.text }}>{c.priority}</span>
                    <PriorityBar pct={c.pct} color={p.bar} />
                  </div>

                  {/* Status */}
                  <div>
                    <span style={{ fontSize: 11, fontWeight: 600, padding: '4px 9px', borderRadius: 20, background: s.bg, color: s.text, border: `1px solid ${s.border}`, whiteSpace: 'nowrap' }}>{c.status}</span>
                  </div>

                  {/* Action */}
                  <div>
                    <button
                      onClick={e => { e.stopPropagation(); navigate('details', { id: c.id }) }}
                      style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid #e8eef6', background: 'white', color: '#4f46e5', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#eef2ff'}
                      onMouseLeave={e => e.currentTarget.style.background = 'white'}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                  </div>
                </div>
              )
            })}

            {/* Pagination */}
            <div style={{ padding: '12px 20px', borderTop: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12, color: '#9ca3af' }}>Showing {rows.length} of 312 active complaints</span>
              <div style={{ display: 'flex', gap: 4 }}>
                {[1,2,3,'…',32].map((p, i) => (
                  <button key={i} onClick={() => typeof p === 'number' && setPage(p)} style={{
                    width: 30, height: 30, borderRadius: 7, border: '1px solid #e8eef6',
                    background: page === p ? '#4f46e5' : 'white',
                    color: page === p ? 'white' : '#6b7280',
                    fontSize: 12, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{p}</button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
