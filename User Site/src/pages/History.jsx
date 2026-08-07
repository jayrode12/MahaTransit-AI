import { useState } from 'react'
import { complaints, badgeStyle } from '../data/complaints'
import AppLayout from '../components/AppLayout'

const transportIcons = {
  Metro: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  Bus: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 6v6M3 6l9-4 9 4v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z"/></svg>,
  Railway: <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="14" rx="2"/><path d="M4 12h16"/></svg>,
}

const statusTabs = [
  { label: 'All Complaints', value: 'All' },
  { label: 'Pending', value: 'Pending' },
  { label: 'In Progress', value: 'In Progress' },
  { label: 'Resolved', value: 'Resolved' },
  { label: 'Closed', value: 'Closed' },
]

const PAGE_SIZE = 5

export default function History({ onNavigate, onViewComplaint, onLogout }) {
  const [transportFilter, setTransportFilter] = useState('All')
  const [activeTab, setActiveTab] = useState('All')
  const [page, setPage] = useState(1)

  const filtered = complaints.filter((c) => {
    const mt = transportFilter === 'All' || c.transport === transportFilter
    const ms = activeTab === 'All' || c.status === activeTab
    return mt && ms
  })

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const countFor = (s) => s === 'All' ? complaints.length : complaints.filter((c) => c.status === s).length

  return (
    <AppLayout currentPage="history" onNavigate={onNavigate} onLogout={onLogout}>
      <h1 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 24, color: '#1E293B', marginBottom: 4 }}>
        Complaint History
      </h1>
      <p style={{ fontSize: 13.5, color: '#64748B', marginBottom: 22 }}>View and track all your submitted complaints.</p>

      {/* Filters */}
      <div style={{
        background: 'white', borderRadius: 16, border: '1px solid #E8EEFF',
        padding: '18px 20px', marginBottom: 16,
        boxShadow: '0 1px 6px rgba(79,70,229,0.05)',
      }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#4F46E5', marginBottom: 14 }}>Filters</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 20 }}>
          {/* Transport toggle */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Transport Type</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['All', 'Bus', 'Metro', 'Railway'].map((t) => (
                <button
                  key={t}
                  onClick={() => { setTransportFilter(t); setPage(1) }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 5,
                    padding: '6px 12px', borderRadius: 8, cursor: 'pointer',
                    fontSize: 12.5, fontWeight: 600,
                    border: transportFilter === t ? '1.5px solid #4F46E5' : '1px solid #E2E8F0',
                    background: transportFilter === t ? 'white' : 'transparent',
                    color: transportFilter === t ? '#4F46E5' : '#475569',
                    fontFamily: "'Inter',sans-serif",
                  }}
                >
                  {t !== 'All' && <span style={{ color: 'inherit' }}>{transportIcons[t]}</span>}
                  {t === 'All' && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>}
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Date range */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Date Range</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px', borderRadius: 8, border: '1px solid #E2E8F0', background: 'white', fontSize: 12.5, color: '#475569' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              01/05/2024 – 21/05/2024
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>

          {/* Status */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Status</div>
            <select
              onChange={(e) => { setActiveTab(e.target.value); setPage(1) }}
              value={activeTab}
              style={{ padding: '7px 12px', borderRadius: 8, border: '1px solid #E2E8F0', background: 'white', fontSize: 12.5, color: '#475569', outline: 'none', minWidth: 130, fontFamily: "'Inter',sans-serif" }}
            >
              <option value="All">All Status</option>
              {['Pending','In Progress','Resolved','Closed'].map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', gap: 8, marginLeft: 'auto' }}>
            <button onClick={() => { setTransportFilter('All'); setActiveTab('All'); setPage(1) }} style={{ padding: '7px 14px', borderRadius: 8, border: '1px solid #E2E8F0', background: 'white', color: '#475569', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', fontFamily: "'Inter',sans-serif" }}>
              Reset
            </button>
            <button style={{ padding: '7px 14px', borderRadius: 8, border: 'none', background: '#4F46E5', color: 'white', fontSize: 12.5, fontWeight: 700, cursor: 'pointer', fontFamily: "'Inter',sans-serif" }}>
              Apply Filters
            </button>
          </div>
        </div>
      </div>

      {/* Tab pills */}
      <div style={{ display: 'flex', borderBottom: '1px solid #E8EEFF', marginBottom: 0 }}>
        {statusTabs.map((tab) => {
          const active = activeTab === tab.value
          return (
            <button
              key={tab.value}
              onClick={() => { setActiveTab(tab.value); setPage(1) }}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '10px 16px', fontSize: 13, fontWeight: active ? 700 : 500,
                color: active ? '#4F46E5' : '#64748B',
                background: 'transparent', border: 'none', cursor: 'pointer',
                position: 'relative', fontFamily: "'Inter',sans-serif",
              }}
            >
              {tab.label}
              <span style={{
                padding: '1px 7px', borderRadius: 10, fontSize: 11, fontWeight: 700,
                background: active ? '#EEF2FF' : '#F1F5F9',
                color: active ? '#4F46E5' : '#94A3B8',
              }}>
                {countFor(tab.value)}
              </span>
              {active && <span style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: '#4F46E5', borderRadius: '2px 2px 0 0' }} />}
            </button>
          )
        })}
      </div>

      {/* Table */}
      <div style={{ background: 'white', borderRadius: '0 0 16px 16px', border: '1px solid #E8EEFF', borderTop: 'none', boxShadow: '0 1px 6px rgba(79,70,229,0.05)' }}>
        {/* Header row */}
        <div style={{ display: 'grid', gridTemplateColumns: '44px 1fr 2fr 1.6fr 1.1fr 44px', padding: '10px 20px', borderBottom: '1px solid #F0F4FF', gap: 12 }}>
          {['', 'Complaint ID', 'Transport Type', 'Date & Time', 'Status', 'Action'].map((h) => (
            <div key={h} style={{ fontSize: 11, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</div>
          ))}
        </div>

        {paged.length === 0 && (
          <div style={{ padding: '40px', textAlign: 'center', color: '#94A3B8', fontSize: 13.5 }}>No complaints found.</div>
        )}

        {paged.map((c, i) => (
          <div
            key={c.id}
            style={{
              display: 'grid', gridTemplateColumns: '44px 1fr 2fr 1.6fr 1.1fr 44px',
              padding: '14px 20px', gap: 12, alignItems: 'center',
              borderBottom: i < paged.length - 1 ? '1px solid #F8FAFF' : 'none',
            }}
          >
            <img src={c.image} alt={c.title} style={{ width: 36, height: 36, borderRadius: 8, objectFit: 'cover', background: '#E0E7FF' }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#1E293B' }}>{c.id}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#94A3B8', marginTop: 3 }}>
                {transportIcons[c.transport]}
                {c.transport}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#1E293B' }}>{c.title}</div>
              <div style={{ fontSize: 11.5, color: '#94A3B8', marginTop: 3 }}>{c.description.substring(0, 55)}…</div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#475569' }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                {c.date}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#94A3B8', marginTop: 3 }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                {c.time}
              </div>
            </div>
            <div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 20, fontSize: 11.5, fontWeight: 600, ...badgeStyle(c.status) }}>
                {c.status}
              </span>
            </div>
            <button
              onClick={() => onViewComplaint(c.id)}
              style={{
                width: 32, height: 32, borderRadius: 8,
                border: `1.5px solid ${badgeStyle(c.status).color}33`,
                background: badgeStyle(c.status).background,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
              }}
              title="View"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={badgeStyle(c.status).color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
              </svg>
            </button>
          </div>
        ))}

        {/* Pagination */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderTop: '1px solid #F0F4FF' }}>
          <span style={{ fontSize: 12, color: '#94A3B8' }}>
            Showing {Math.min((page-1)*PAGE_SIZE+1, filtered.length)}–{Math.min(page*PAGE_SIZE, filtered.length)} of {filtered.length} complaints
          </span>
          <div style={{ display: 'flex', gap: 4 }}>
            {[
              <button key="prev" onClick={() => setPage((p) => Math.max(1,p-1))} disabled={page===1} style={{ width: 30, height: 30, borderRadius: 7, border: '1px solid #E2E8F0', background: 'white', cursor: page===1?'default':'pointer', opacity: page===1?0.4:1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
              </button>,
              ...Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} onClick={() => setPage(i+1)} style={{ width: 30, height: 30, borderRadius: 7, border: '1px solid #E2E8F0', background: page===i+1?'#4F46E5':'white', color: page===i+1?'white':'#475569', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: "'Inter',sans-serif" }}>
                  {i+1}
                </button>
              )),
              <button key="next" onClick={() => setPage((p) => Math.min(totalPages,p+1))} disabled={page===totalPages} style={{ width: 30, height: 30, borderRadius: 7, border: '1px solid #E2E8F0', background: 'white', cursor: page===totalPages?'default':'pointer', opacity: page===totalPages?0.4:1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
              </button>,
            ]}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
