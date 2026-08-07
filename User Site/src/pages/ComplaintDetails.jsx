import { complaints, badgeStyle } from '../data/complaints'
import AppLayout from '../components/AppLayout'
import ActionStatusStepper from '../components/ActionStatusStepper'

export default function ComplaintDetails({ complaintId, onNavigate, onLogout }) {
  const c = complaints.find((x) => x.id === complaintId) ?? complaints[0]

  const detailImages = [
    c.image,
    c.image.replace('w=400', 'w=401'),
    c.image.replace('w=400', 'w=402'),
  ]

  return (
    <AppLayout currentPage="complaint-details" onNavigate={onNavigate} onLogout={onLogout}>
      {/* Back */}
      <button
        onClick={() => onNavigate('history')}
        style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#4F46E5', fontSize: 13, fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', marginBottom: 16, fontFamily: "'Inter',sans-serif" }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        Back to History
      </button>

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 22 }}>
        <div>
          <h1 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 24, color: '#1E293B', marginBottom: 4 }}>Complaint Details</h1>
          <p style={{ fontSize: 13.5, color: '#64748B' }}>View the details and status of your complaint</p>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '8px 16px', borderRadius: 10, border: '1.5px solid #4F46E5', background: 'white', color: '#4F46E5', fontWeight: 600, fontSize: 13, cursor: 'pointer', fontFamily: "'Inter',sans-serif" }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          Edit Complaint
        </button>
      </div>

      {/* ID strip */}
      <div style={{
        background: 'white', borderRadius: 16, border: '1px solid #E8EEFF',
        padding: '18px 24px', marginBottom: 16,
        display: 'grid', gridTemplateColumns: 'auto 1fr 1fr 1fr', gap: 24, alignItems: 'center',
        boxShadow: '0 1px 6px rgba(79,70,229,0.05)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="4" width="16" height="14" rx="2"/><path d="M4 12h16"/><path d="M12 4v8"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 2 }}>Complaint ID</div>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 15, color: '#1E293B' }}>{c.id}</div>
          </div>
        </div>

        <Divider>
          <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 6 }}>Status</div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 8, fontSize: 13, fontWeight: 700, ...badgeStyle(c.status) }}>
            {c.status}
          </span>
        </Divider>

        <Divider>
          <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 4 }}>Submitted On</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 600, color: '#1E293B' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            {c.date}, {c.time}
          </div>
        </Divider>

        <Divider>
          <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 4 }}>Submitted By</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#4F46E5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
              {(c.submittedBy ?? 'U')[0]}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#1E293B' }}>{c.submittedBy ?? 'Citizen User'}</div>
              <div style={{ fontSize: 11, color: '#94A3B8' }}>{c.submittedEmail ?? 'user@example.com'}</div>
            </div>
          </div>
        </Divider>
      </div>

      {/* Transport details */}
      <SectionCard title="1. Transport & Journey Details">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0 }}>
          {[
            { label: 'Transport Type', value: c.transport === 'Railway' ? 'Railway (Mumbai Local)' : c.transport },
            { label: 'Local Line', value: c.line ?? '—' },
            { label: 'Direction', value: c.transport === 'Railway' ? 'Churchgate → Virar' : '—' },
            { label: 'Train Type', value: c.transport === 'Railway' ? 'Slow Local' : '—' },
          ].map((f, i) => (
            <div key={f.label} style={{ padding: '0 0 16px', paddingLeft: i > 0 ? 20 : 0, borderLeft: i > 0 ? '1px solid #F0F4FF' : 'none' }}>
              <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 4 }}>{f.label}</div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: '#1E293B' }}>{f.value}</div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid #F0F4FF', paddingTop: 16, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0 }}>
          {[
            { label: 'Train Number', value: c.transport === 'Railway' ? '5189' : '—' },
            { label: 'Boarding Station', value: c.station ?? c.location },
            { label: 'Next Station', value: 'Khar Road (KHR)' },
            { label: 'Date & Time of Journey', value: `${c.date}, ${c.time}` },
          ].map((f, i) => (
            <div key={f.label} style={{ paddingLeft: i > 0 ? 20 : 0, borderLeft: i > 0 ? '1px solid #F0F4FF' : 'none' }}>
              <div style={{ fontSize: 11, color: '#94A3B8', marginBottom: 4 }}>{f.label}</div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: '#1E293B', display: 'flex', alignItems: 'center', gap: 5 }}>
                {f.label.includes('Date') && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>}
                {f.value}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Complaint details */}
      <SectionCard title="2. Complaint Details">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 8 }}>Description</div>
            <p style={{ fontSize: 13.5, color: '#475569', lineHeight: 1.65 }}>{c.description}</p>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 8 }}>Images</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {detailImages.map((img, i) => (
                <div key={i} style={{ position: 'relative' }}>
                  <img src={img} alt={`Evidence ${i+1}`} style={{ width: 72, height: 58, borderRadius: 8, objectFit: 'cover', background: '#E0E7FF', display: 'block' }} />
                  <button style={{
                    position: 'absolute', inset: 0, borderRadius: 8, border: 'none',
                    background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    opacity: 0, cursor: 'pointer',
                  }} onMouseEnter={(e) => e.currentTarget.style.opacity='1'} onMouseLeave={(e) => e.currentTarget.style.opacity='0'}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 8 }}>Voice Complaint</div>
            <div style={{ background: '#F8FAFF', borderRadius: 12, border: '1px solid #E0E7FF', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <button style={{ width: 32, height: 32, borderRadius: '50%', background: '#4F46E5', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="white" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              </button>
              <div style={{ display: 'flex', gap: 2, flex: 1, alignItems: 'center' }}>
                {Array.from({ length: 22 }).map((_, i) => (
                  <div key={i} style={{ width: 2, borderRadius: 2, background: i < 10 ? '#4F46E5' : '#C7D2FE', height: 4 + Math.abs(Math.sin(i * 0.7)) * 14 }} />
                ))}
              </div>
              <span style={{ fontSize: 11, color: '#64748B', flexShrink: 0 }}>00:32 / 01:15</span>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Action status timeline */}
      <SectionCard title="3. Action Status">
        <ActionStatusStepper status={c.status} />
      </SectionCard>

      {/* Info note */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 18px', borderRadius: 12, background: '#EEF2FF', border: '1px solid #C7D2FE', color: '#4F46E5', fontSize: 13 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        We will notify you once there is an update on your complaint.
      </div>
    </AppLayout>
  )
}

function SectionCard({ title, children }) {
  return (
    <div style={{ background: 'white', borderRadius: 16, border: '1px solid #E8EEFF', padding: '20px 24px', marginBottom: 16, boxShadow: '0 1px 6px rgba(79,70,229,0.05)' }}>
      <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 15, color: '#1E293B', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: '#4F46E5' }} />
        {title}
      </h2>
      {children}
    </div>
  )
}

function Divider({ children }) {
  return (
    <div style={{ borderLeft: '1px solid #F0F4FF', paddingLeft: 24 }}>
      {children}
    </div>
  )
}
