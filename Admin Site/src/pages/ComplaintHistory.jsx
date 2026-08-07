import { useState } from 'react'
import Sidebar from '../components/Sidebar.jsx'
import Topbar from '../components/Topbar.jsx'

const THUMBS = [
  'https://images.unsplash.com/photo-1581362072978-14998d01fdaa?w=56&h=56&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1570129477492-45c003dc62c5?w=56&h=56&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=56&h=56&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=56&h=56&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=56&h=56&fit=crop&auto=format',
]

const ALL = [
  { id: 'MMM-2024-0145', title: 'AC not cooling in Coach B2',          desc: 'Air conditioning unit stopped functioning during peak hours.', transport: 'Metro', line: 'Line 7', priority: 'Low',    status: 'Closed', date: '21 May 2024', time: '09:15 AM', t: 0 },
  { id: 'MMM-2024-0065', title: 'Door closing issue in Coach C1',      desc: 'Doors not closing properly at Jogeshwari station.', transport: 'Metro', line: 'Line 1', priority: 'Low',    status: 'Closed', date: '20 May 2024', time: '04:20 PM', t: 1 },
  { id: 'MMM-2024-0031', title: 'Seat damage in Coach A3',             desc: 'Multiple seats with torn cushions and broken armrests.', transport: 'Metro', line: 'Line 2A', priority: 'Low',    status: 'Closed', date: '18 May 2024', time: '08:45 PM', t: 2 },
  { id: 'MMM-2024-0089', title: 'Signal failure at BKC station',       desc: 'Intermittent failure causing up to 12 min delays on Line 3.', transport: 'Metro', line: 'Line 3', priority: 'High',   status: 'Closed', date: '15 May 2024', time: '02:10 PM', t: 3 },
  { id: 'MMM-2024-0072', title: 'Escalator out of service at Andheri', desc: 'Main escalator at exit 2 non-functional since morning.', transport: 'Metro', line: 'Line 1', priority: 'Medium', status: 'Closed', date: '14 May 2024', time: '11:30 AM', t: 4 },
  { id: 'MMM-2024-0060', title: 'Overcrowding at Borivali platform',   desc: 'Severe overcrowding during morning rush, insufficient staff.', transport: 'Metro', line: 'Line 2A', priority: 'High',   status: 'Closed', date: '14 May 2024', time: '09:00 AM', t: 0 },
  { id: 'MMM-2024-0055', title: 'Broken platform display at Andheri',  desc: 'Display board showing corrupted data, unreadable for passengers.', transport: 'Metro', line: 'Line 7', priority: 'Low',    status: 'Closed', date: '13 May 2024', time: '05:45 PM', t: 1 },
  { id: 'MMM-2024-0047', title: 'Water leakage near ticket counter',   desc: 'Dripping from ceiling at Cuffe Parade, creating slip hazard.', transport: 'Metro', line: 'Line 3', priority: 'Medium', status: 'Closed', date: '12 May 2024', time: '03:20 PM', t: 2 },
  { id: 'MMM-2024-0039', title: 'CCTV camera offline at Ghatkopar',   desc: 'Two cameras in the concourse offline — security blind spot.', transport: 'Metro', line: 'Line 1', priority: 'High',   status: 'Closed', date: '11 May 2024', time: '01:15 PM', t: 3 },
  { id: 'MMM-2024-0021', title: 'Unclean coaches reported',            desc: 'Litter and stains in coaches on the Malad–Goregaon stretch.', transport: 'Metro', line: 'Line 2A', priority: 'Medium', status: 'Closed', date: '10 May 2024', time: '10:30 AM', t: 4 },
]

const PRI = {
  High:   { text: '#dc2626', bg: '#fef2f2', dot: '#ef4444' },
  Medium: { text: '#d97706', bg: '#fffbeb', dot: '#f59e0b' },
  Low:    { text: '#16a34a', bg: '#f0fdf4', dot: '#22c55e' },
}

const TABS = [
  { id: 'all',    label: 'All Closed',      count: 612  },
  { id: 'high',   label: 'High Priority',   count: 54   },
  { id: 'medium', label: 'Medium Priority', count: 178  },
  { id: 'low',    label: 'Low Priority',    count: 124  },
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

export default function ComplaintHistory({ navigate, onLogout }) {
  const [tab, setTab] = useState('all')
  const [page, setPage] = useState(1)

  const rows = tab === 'all' ? ALL : ALL.filter(c => c.priority.toLowerCase() === tab)

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f7fb' }}>
      <Sidebar currentPage="history" navigate={navigate} onLogout={onLogout} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Topbar currentPage="history" navigate={navigate} onLogout={onLogout} />

        <div style={{ padding: '28px 32px', flex: 1 }}>

          {/* Header */}
          <div style={{ marginBottom: 20 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#111827', margin: 0 }}>Complaint History</h1>
            <p style={{ color: '#6b7280', margin: '3px 0 0', fontSize: 13 }}>Closed and resolved complaints — full historical record.</p>
          </div>

          {/* Filters row */}
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
            {[
              { label: 'Transport', opts: ['Metro', 'BEST Bus', 'Local Train'] },
              { label: 'Line',      opts: ['All Lines', 'Line 1', 'Line 2A', 'Line 3', 'Line 7'] },
              { label: 'Priority',  opts: ['All Priorities', 'High', 'Medium', 'Low'] },
            ].map(({ label, opts }) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</span>
                <select style={SEL}>{opts.map(o => <option key={o}>{o}</option>)}</select>
              </div>
            ))}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 0.5 }}>Date Range</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, border: '1.5px solid #e8eef6', borderRadius: 7, padding: '7px 11px', background: 'white', fontSize: 13, color: '#6b7280' }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                10 May – 21 May 2024
              </div>
            </div>
            <button style={{ marginTop: 18, padding: '7px 14px', borderRadius: 7, border: '1.5px solid #e8eef6', background: 'white', color: '#4f46e5', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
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
            <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr 130px 110px 56px', padding: '10px 20px', borderBottom: '1px solid #f1f5f9', background: '#fafbfd' }}>
              {['COMPLAINT', 'DESCRIPTION', 'DATE & TIME', 'STATUS', ''].map((h, i) => (
                <div key={i} style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', letterSpacing: 0.7 }}>{h}</div>
              ))}
            </div>

            {/* Rows */}
            {rows.map((c) => {
              const p = PRI[c.priority]
              return (
                <div key={c.id}
                  onClick={() => navigate('details', { id: c.id })}
                  style={{ display: 'grid', gridTemplateColumns: '280px 1fr 130px 110px 56px', padding: '14px 20px', borderBottom: '1px solid #f8fafc', cursor: 'pointer', alignItems: 'center', transition: 'background 0.1s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  {/* Complaint ID + transport */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                    <img src={THUMBS[c.t]} alt="" style={{ width: 44, height: 44, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#1f2937', letterSpacing: 0.3, fontFamily: 'monospace' }}>{c.id}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 3 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: p.dot }} />
                        <span style={{ fontSize: 11, color: '#9ca3af' }}>{c.transport} · {c.line}</span>
                      </div>
                      <span style={{ display: 'inline-block', marginTop: 4, fontSize: 10, fontWeight: 600, padding: '1px 7px', borderRadius: 5, background: p.bg, color: p.text }}>{c.priority}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <div style={{ paddingRight: 20 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 2 }}>{c.title}</div>
                    <div style={{ fontSize: 12, color: '#9ca3af', lineHeight: 1.5, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical' }}>{c.desc}</div>
                  </div>

                  {/* Date & time */}
                  <div>
                    <div style={{ fontSize: 12, color: '#374151', fontWeight: 500 }}>{c.date}</div>
                    <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>{c.time}</div>
                  </div>

                  {/* Status */}
                  <div>
                    <span style={{ fontSize: 12, fontWeight: 600, padding: '4px 10px', borderRadius: 20, background: '#f1f5f9', color: '#64748b', border: '1px solid #e2e8f0' }}>Closed</span>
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
              <span style={{ fontSize: 12, color: '#9ca3af' }}>Showing {rows.length} of 612 complaints</span>
              <div style={{ display: 'flex', gap: 4 }}>
                {[1,2,3,'…',62].map((p, i) => (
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
