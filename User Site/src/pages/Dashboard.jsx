import { complaints, badgeStyle } from '../data/complaints'
import AppLayout from '../components/AppLayout'

const ongoing = complaints.filter((c) => c.status === 'Pending' || c.status === 'In Progress')
const recent = complaints.filter((c) => c.status === 'Closed' || c.status === 'Resolved').slice(0, 3)

export default function Dashboard({ onNavigate, onViewComplaint, onLogout }) {
  const pending = ongoing.filter((c) => c.status === 'Pending').length
  const inProgress = ongoing.filter((c) => c.status === 'In Progress').length

  return (
    <AppLayout currentPage="dashboard" onNavigate={onNavigate} onLogout={onLogout}>
      {/* Welcome banner */}
      <div style={{
        borderRadius: 18, padding: '28px 32px', marginBottom: 24,
        background: 'linear-gradient(130deg, #EEF2FF 0%, #E0E7FF 100%)',
        border: '1px solid #C7D2FE',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        overflow: 'hidden', minHeight: 130,
      }}>
        <div>
          <h1 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 28, color: '#1E293B', marginBottom: 8 }}>
            Welcome Back!
          </h1>
          <p style={{ color: '#64748B', fontSize: 14, lineHeight: 1.6 }}>
            Manage and track your complaints easily.<br />
            Here's what's happening today.
          </p>
        </div>
        {/* Decorative */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, opacity: 0.85 }}>
          <div style={{
            background: 'white', borderRadius: 16, padding: '14px 16px',
            width: 160, boxShadow: '0 4px 20px rgba(79,70,229,0.12)',
          }}>
            {[1, 2, 3].map((i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: i < 3 ? 10 : 0 }}>
                <div style={{
                  width: 18, height: 18, borderRadius: 5, flexShrink: 0,
                  background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5l2 2 4-4" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div style={{ height: 6, borderRadius: 3, flex: 1, background: i === 3 ? '#E0E7FF' : '#C7D2FE' }} />
              </div>
            ))}
          </div>
          <div style={{
            background: 'white', borderRadius: 14, padding: '10px 14px',
            display: 'flex', alignItems: 'center', gap: 8,
            boxShadow: '0 4px 20px rgba(79,70,229,0.12)',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#4F46E5' }}>Status updated</span>
          </div>
        </div>
      </div>

      {/* Ongoing complaints */}
      <SectionHeader
        icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>}
        title="Ongoing Complaints"
        action="View All"
        onAction={() => onNavigate('history')}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 28 }}>
        {[
          { value: ongoing.length, label: 'Total Ongoing', sub: 'Complaints', color: '#4F46E5', bg: '#EEF2FF',
            icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/></svg> },
          { value: pending, label: 'Pending', sub: 'Complaints', color: '#D97706', bg: '#FFFBEB',
            icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> },
          { value: inProgress, label: 'In Progress', sub: 'Complaints', color: '#2563EB', bg: '#EFF6FF',
            icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.51"/></svg> },
          { value: 1, label: 'Awaiting Parts', sub: 'Complaints', color: '#7C3AED', bg: '#F5F3FF',
            icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> },
        ].map((s) => (
          <div key={s.label} style={{
            background: 'white', borderRadius: 14, border: '1px solid #E8EEFF',
            padding: '18px', display: 'flex', alignItems: 'center', gap: 14,
            boxShadow: '0 1px 6px rgba(79,70,229,0.05)',
          }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {s.icon}
            </div>
            <div>
              <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 26, color: s.color, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 3, lineHeight: 1.4 }}>{s.label}<br/>{s.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent history */}
      <SectionHeader
        icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
        title="Recent Complaint History"
        action="View All History"
        onAction={() => onNavigate('history')}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
        {recent.map((c) => (
          <button
            key={c.id}
            onClick={() => onViewComplaint(c.id)}
            style={{
              background: 'white', borderRadius: 14, border: '1px solid #E8EEFF',
              padding: '16px', textAlign: 'left', cursor: 'pointer',
              boxShadow: '0 1px 6px rgba(79,70,229,0.05)',
              transition: 'all 0.15s',
            }}
          >
            <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
              <img
                src={c.image}
                alt={c.title}
                style={{ width: 78, height: 60, borderRadius: 10, objectFit: 'cover', flexShrink: 0, background: '#E0E7FF' }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  padding: '2px 8px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                  marginBottom: 5, ...badgeStyle(c.status),
                }}>
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/>
                  </svg>
                  {c.status}
                </span>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 13, color: '#1E293B' }}>{c.id}</div>
                <div style={{ fontSize: 12, color: '#64748B', marginTop: 2, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{c.title}</div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 11, color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  {c.date} | {c.time}
                </div>
                <div style={{ fontSize: 11, color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 4, marginTop: 3 }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  {c.location}
                </div>
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C7D2FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
          </button>
        ))}
      </div>
    </AppLayout>
  )
}

function SectionHeader({ icon, title, action, onAction }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
        <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 16, color: '#1E293B' }}>{title}</h2>
      </div>
      <button onClick={onAction} style={{ background: 'none', border: 'none', color: '#4F46E5', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'Inter',sans-serif" }}>
        {action}
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
      </button>
    </div>
  )
}
