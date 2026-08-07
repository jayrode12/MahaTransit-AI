import { useState } from 'react'
import Sidebar from '../components/Sidebar.jsx'
import Topbar from '../components/Topbar.jsx'

const RELATED = [
  { id: 'MMM-2024-05-21-00123', current: true,  submitted: '21 May 2024, 10:24 AM', name: 'Rohit Sharma',  from: 'Andheri', to: 'Western Express Highway', type: 'Service Related', dupCount: 18, priority: 'High (72%)', status: 'Under Investigation' },
  { id: 'MMM-2024-05-21-00118', current: false, submitted: '21 May 2024, 09:58 AM', name: 'Neha Gupta',    from: 'Andheri', to: 'Western Express Highway', type: 'Service Related', dupCount: 18, priority: 'High (72%)', status: 'Assigned' },
  { id: 'MMM-2024-05-21-00107', current: false, submitted: '21 May 2024, 09:32 AM', name: 'Aman Verma',    from: 'Andheri', to: 'Western Express Highway', type: 'Service Related', dupCount: 18, priority: 'High (72%)', status: 'Under Investigation' },
]

const STATUS_STYLE = {
  'Under Investigation': { bg: '#e0e7ff', text: '#4338ca' },
  'Assigned':            { bg: '#dbeafe', text: '#1d4ed8' },
  'Resolved':            { bg: '#dcfce7', text: '#15803d' },
}

function PriorityGauge({ pct = 72 }) {
  const r = 70
  const cx = 100, cy = 100
  const startAngle = 180
  const sweep = 180
  const toRad = d => (d * Math.PI) / 180

  const arc = (a, r) => {
    const rad = toRad(a)
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
  }

  const segs = [
    { color: '#22c55e', from: 180, to: 240 },
    { color: '#f59e0b', from: 240, to: 300 },
    { color: '#ef4444', from: 300, to: 360 },
  ]

  const needleAngle = 180 + (pct / 100) * 180
  const needleEnd = arc(needleAngle, 56)

  const describeArc = (a1, a2, rr) => {
    const s = arc(a1, rr), e = arc(a2, rr)
    const large = a2 - a1 > 180 ? 1 : 0
    return `M ${s.x} ${s.y} A ${rr} ${rr} 0 ${large} 1 ${e.x} ${e.y}`
  }

  return (
    <svg viewBox="0 0 200 120" style={{ width: 200, height: 120 }}>
      {segs.map(({ color, from, to }) => (
        <path key={color} d={describeArc(from, to, r)} fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" />
      ))}
      {/* Track background */}
      <path d={describeArc(180, 360, r)} fill="none" stroke="#f1f5f9" strokeWidth={14} />
      {segs.map(({ color, from, to }) => (
        <path key={color} d={describeArc(from, to, r)} fill="none" stroke={color} strokeWidth={14} strokeLinecap="butt" />
      ))}
      {/* Needle */}
      <line x1={cx} y1={cy} x2={needleEnd.x} y2={needleEnd.y} stroke="#1e1b4b" strokeWidth={3} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={6} fill="#1e1b4b" />
      {/* Labels */}
      <text x={cx} y={cy + 22} textAnchor="middle" fontSize={22} fontWeight="800" fill="#1e1b4b">{pct}%</text>
      <text x={cx} y={cy + 36} textAnchor="middle" fontSize={11} fontWeight="600" fill="#ef4444">High Priority</text>
    </svg>
  )
}

export default function ComplaintDetails({ navigate, params = {}, onLogout }) {
  const [actionType, setActionType] = useState('Maintenance')
  const [comment, setComment] = useState('')
  const [showFullTimeline, setShowFullTimeline] = useState(false)

  const complaintId = params.id || 'MMM-2024-05-21-00123'

  const timeline = [
    { label: 'Complaint Submitted',     date: '21 May 2024, 10:24 AM', by: 'By Passenger', done: true,   color: '#64748b' },
    { label: 'Under Investigation',      date: '21 May 2024, 10:28 AM', by: 'By Admin',     done: true,   color: '#4f46e5' },
    { label: 'Assigned to Field Officer',date: '21 May 2024, 11:05 AM', by: 'By Admin',     done: true,   color: '#22c55e' },
  ]

  const actionTypes = [
    { id: 'Maintenance', icon: '🔧', desc: 'For infrastructure, equipment or technical issues' },
    { id: 'Security',    icon: '🛡️', desc: 'For safety, security or passenger misconduct' },
    { id: 'Cleaning',    icon: '🧹', desc: 'For cleanliness, hygiene or sanitation issues' },
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f0f4ff' }}>
      <Sidebar currentPage="details" navigate={navigate} onLogout={onLogout} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
        <Topbar currentPage="details" navigate={navigate} onLogout={onLogout} />

        <div style={{ padding: '28px 36px', flex: 1 }}>
          {/* Breadcrumb + header */}
          <button onClick={() => navigate('history')} style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#4f46e5', fontWeight: 600, fontSize: 13, background: 'none', border: 'none', cursor: 'pointer', marginBottom: 12 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6" /></svg>
            Back to History
          </button>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1e1b4b', margin: 0 }}>Complaint Details</h1>
              <p style={{ color: '#64748b', margin: '4px 0 0', fontSize: 14 }}>View complete details and take action on this complaint.</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#475569', fontSize: 13 }}>
              <span style={{ fontWeight: 500 }}>Complaint ID:</span>
              <span style={{ fontWeight: 700, color: '#1e1b4b', fontFamily: 'monospace' }}>{complaintId}</span>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#4f46e5' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
              </button>
            </div>
          </div>

          {/* Transport info bar */}
          <div style={{ background: 'white', borderRadius: 14, border: '1px solid #e0e7ff', padding: '18px 24px', marginBottom: 20, display: 'flex', gap: 0, boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
            {[
              { label: 'Transport Type', val: 'Metro',                         metroIcon: true },
              { label: 'Line',           val: 'Line 1 (Versova – Ghatkopar)' },
              { label: 'From Station',   val: 'Andheri' },
              { label: 'To / Next Station', val: 'Western Express Highway' },
              { label: 'Submitted On',   val: '21 May 2024, 10:24 AM',        calIcon: true },
            ].map(({ label, val, metroIcon, calIcon }, i) => (
              <div key={label} style={{ flex: 1, paddingLeft: i === 0 ? 0 : 20, borderLeft: i === 0 ? 'none' : '1px solid #f1f5f9' }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 6 }}>{label}</div>
                <div style={{ fontWeight: 700, color: '#1e1b4b', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                  {metroIcon && (
                    <div style={{ width: 32, height: 32, background: '#eef2ff', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="18" height="18" viewBox="0 0 26 26" fill="none">
                        <rect x="3" y="7" width="20" height="13" rx="3" fill="#4f46e5"/>
                        <rect x="6" y="5" width="14" height="4" rx="2" fill="#4f46e5" opacity="0.5"/>
                        <rect x="5" y="10" width="6" height="5" rx="1.2" fill="white" opacity="0.85"/>
                        <rect x="15" y="10" width="6" height="5" rx="1.2" fill="white" opacity="0.85"/>
                        <rect x="5" y="19" width="4" height="2.5" rx="1.2" fill="#4f46e5" opacity="0.5"/>
                        <rect x="17" y="19" width="4" height="2.5" rx="1.2" fill="#4f46e5" opacity="0.5"/>
                      </svg>
                    </div>
                  )}
                  {calIcon && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>}
                  {val}
                </div>
              </div>
            ))}
          </div>

          {/* Main two-column layout */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
            {/* Left: Complaint Info + Timeline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Complaint Info */}
              <div style={{ background: 'white', borderRadius: 14, border: '1px solid #e0e7ff', padding: '24px', boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                  <h3 style={{ fontWeight: 700, fontSize: 15, color: '#1e1b4b', margin: 0 }}>Complaint Information</h3>
                </div>
                {[
                  { label: 'Complaint ID',   val: complaintId, mono: true },
                  { label: 'Passenger Name', val: 'Rohit Sharma' },
                  { label: 'Contact',        val: '+91 98765 43210' },
                  { label: 'Email',          val: 'rohit.sharma@email.com' },
                ].map(({ label, val, mono }) => (
                  <div key={label} style={{ display: 'flex', marginBottom: 14 }}>
                    <span style={{ width: 140, fontSize: 13, color: '#64748b', flexShrink: 0 }}>{label}</span>
                    <span style={{ fontSize: 13, color: '#1e293b', fontWeight: 500, fontFamily: mono ? 'monospace' : 'inherit' }}>{val}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', marginBottom: 14 }}>
                  <span style={{ width: 140, fontSize: 13, color: '#64748b', flexShrink: 0 }}>Complaint Type</span>
                  <span style={{ background: '#dbeafe', color: '#1d4ed8', fontWeight: 600, fontSize: 12, padding: '2px 10px', borderRadius: 6 }}>Service Related</span>
                </div>
                <div style={{ display: 'flex', marginBottom: 14 }}>
                  <span style={{ width: 140, fontSize: 13, color: '#64748b', flexShrink: 0 }}>Description</span>
                  <p style={{ fontSize: 13, color: '#1e293b', margin: 0, lineHeight: 1.6 }}>
                    The train was heavily crowded during peak hours. Many passengers could not board. Also, the announcement system was not working properly.
                  </p>
                </div>
                {/* Attachments */}
                <div style={{ display: 'flex' }}>
                  <span style={{ width: 140, fontSize: 13, color: '#64748b', flexShrink: 0 }}>Attachments</span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {['#4a5568','#2d3748','#1a202c'].map((c, i) => (
                      <div key={i} style={{ width: 52, height: 52, background: c, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                      </div>
                    ))}
                    <div style={{ width: 52, height: 52, border: '1.5px dashed #e0e7ff', borderRadius: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 10, color: '#64748b', gap: 2 }}>
                      <span style={{ fontWeight: 700 }}>+</span>
                      View All<br/>3 Files
                    </div>
                  </div>
                </div>
                {/* Voice complaint */}
                <div style={{ display: 'flex', marginTop: 14, alignItems: 'center' }}>
                  <span style={{ width: 140, fontSize: 13, color: '#64748b', flexShrink: 0 }}>Voice Complaint</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#f0f4ff', borderRadius: 10, padding: '8px 14px', border: '1px solid #e0e7ff' }}>
                    <button style={{ width: 30, height: 30, borderRadius: '50%', background: '#4f46e5', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                    </button>
                    <div style={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      {Array.from({ length: 24 }).map((_, i) => (
                        <div key={i} style={{ width: 2, height: 6 + Math.sin(i * 0.8) * 6, background: '#818cf8', borderRadius: 1 }} />
                      ))}
                    </div>
                    <span style={{ fontSize: 12, color: '#64748b', whiteSpace: 'nowrap' }}>00:32 / 01:15</span>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div style={{ background: 'white', borderRadius: 14, border: '1px solid #e0e7ff', padding: '24px', boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, color: '#1e1b4b', margin: '0 0 20px' }}>Timeline</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                  {timeline.map(({ label, date, by, color }, i) => (
                    <div key={i} style={{ display: 'flex', gap: 14, position: 'relative' }}>
                      {i < timeline.length - 1 && (
                        <div style={{ position: 'absolute', left: 7, top: 20, width: 2, height: 'calc(100% + 4px)', background: '#e0e7ff' }} />
                      )}
                      <div style={{ width: 16, height: 16, borderRadius: '50%', background: color, flexShrink: 0, marginTop: 2, zIndex: 1 }} />
                      <div style={{ paddingBottom: 20, flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <div style={{ fontWeight: 700, color: '#1e1b4b', fontSize: 13 }}>{label}</div>
                          <div style={{ color: '#64748b', fontSize: 12, marginTop: 2 }}>{date}</div>
                        </div>
                        <span style={{ fontSize: 12, color: '#94a3b8' }}>{by}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setShowFullTimeline(!showFullTimeline)}
                  style={{ marginTop: 4, display: 'flex', alignItems: 'center', gap: 6, color: '#4f46e5', fontWeight: 600, fontSize: 13, background: '#f0f4ff', border: '1px solid #e0e7ff', borderRadius: 8, padding: '8px 14px', cursor: 'pointer' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points={showFullTimeline ? "18 15 12 9 6 15" : "6 9 12 15 18 9"}/></svg>
                  {showFullTimeline ? 'Hide' : 'View Full History'}
                </button>
              </div>
            </div>

            {/* Right: Priority + Take Action */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Priority Assessment */}
              <div style={{ background: 'white', borderRadius: 14, border: '1px solid #e0e7ff', padding: '24px', boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
                  <h3 style={{ fontWeight: 700, fontSize: 15, color: '#1e1b4b', margin: 0 }}>Priority Assessment</h3>
                </div>
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', flex: 1 }}>
                    <PriorityGauge pct={72} />
                  </div>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <p style={{ fontSize: 12, color: '#64748b', lineHeight: 1.6, margin: 0, background: '#f8faff', padding: 12, borderRadius: 8, border: '1px solid #f1f5f9' }}>
                      Priority is calculated using multiple parameters. One of the key factors is the number of duplicate complaints received for the same issue.
                    </p>
                    <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 10, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                      <div>
                        <div style={{ fontWeight: 700, color: '#1e1b4b', fontSize: 15 }}>18</div>
                        <div style={{ fontSize: 11, color: '#64748b' }}>Duplicate Complaints<br />(For same issue, same line & section)</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10, marginTop: 14 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
                  <p style={{ fontSize: 12, color: '#1d4ed8', margin: 0 }}>More duplicate complaints indicate higher impact and affect more passengers, therefore increasing the priority level.</p>
                </div>
              </div>

              {/* Take Action */}
              <div style={{ background: 'white', borderRadius: 14, border: '1px solid #e0e7ff', padding: '24px', boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <span style={{ fontSize: 16 }}>🔨</span>
                  <h3 style={{ fontWeight: 700, fontSize: 15, color: '#1e1b4b', margin: 0 }}>Take Action</h3>
                </div>

                <div style={{ fontSize: 13, color: '#64748b', marginBottom: 10, fontWeight: 500 }}>Select Action Type</div>
                <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
                  {actionTypes.map(({ id, icon, desc }) => (
                    <button
                      key={id}
                      onClick={() => setActionType(id)}
                      style={{
                        flex: 1, padding: '12px', borderRadius: 10, cursor: 'pointer', textAlign: 'left',
                        border: actionType === id ? '2px solid #4f46e5' : '1.5px solid #e0e7ff',
                        background: actionType === id ? '#eef2ff' : 'white', transition: 'all 0.15s',
                      }}
                    >
                      <div style={{ fontSize: 14, marginBottom: 4 }}>{icon}</div>
                      <div style={{ fontWeight: 700, fontSize: 13, color: '#1e1b4b', marginBottom: 3 }}>{id}</div>
                      <div style={{ fontSize: 11, color: '#64748b', lineHeight: 1.4 }}>{desc}</div>
                      {actionType === id && (
                        <div style={{ marginTop: 8, display: 'flex', justifyContent: 'flex-end' }}>
                          <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="white"><polyline points="20 6 9 17 4 12"/></svg>
                          </div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                  <div>
                    <div style={{ fontSize: 13, color: '#64748b', fontWeight: 500, marginBottom: 6 }}>Assign To</div>
                    <select style={{ width: '100%', border: '1.5px solid #e0e7ff', borderRadius: 8, padding: '9px 12px', fontSize: 13, color: '#1e293b', background: 'white', cursor: 'pointer' }}>
                      <option>Select Field Officer</option>
                      <option>Officer Rajan Mehta</option>
                      <option>Officer Priya Desai</option>
                      <option>Officer Suresh Kumar</option>
                    </select>
                  </div>
                  <div>
                    <div style={{ fontSize: 13, color: '#64748b', fontWeight: 500, marginBottom: 6 }}>Add Comment / Update</div>
                    <textarea
                      value={comment}
                      onChange={e => setComment(e.target.value)}
                      placeholder="Enter comment or update details..."
                      maxLength={500}
                      rows={1}
                      style={{ width: '100%', border: '1.5px solid #e0e7ff', borderRadius: 8, padding: '9px 12px', fontSize: 13, color: '#1e293b', resize: 'none', fontFamily: 'Inter, sans-serif', boxSizing: 'border-box' }}
                    />
                    <div style={{ textAlign: 'right', fontSize: 11, color: '#94a3b8' }}>{comment.length}/500</div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button style={{ padding: '11px 28px', borderRadius: 10, border: 'none', background: '#4f46e5', color: 'white', fontWeight: 700, fontSize: 14, cursor: 'pointer', boxShadow: '0 2px 12px rgba(79,70,229,0.3)' }}>
                    Submit Action
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Related complaints */}
          <div style={{ background: 'white', borderRadius: 14, border: '1px solid #e0e7ff', overflow: 'hidden', boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
            <div style={{ padding: '18px 24px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, color: '#1e1b4b', margin: 0 }}>Related Complaints (Same Issue, Same Line & Section)</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 8, padding: '4px 10px' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
                  <span style={{ fontSize: 11, color: '#1d4ed8' }}>These complaints are duplicates of the same issue and are counted in the priority calculation.</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button style={{ padding: '8px 14px', borderRadius: 8, border: '1.5px solid #e0e7ff', background: 'white', color: '#4f46e5', fontWeight: 600, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                  Apply Same Reply to All
                </button>
                <button style={{ padding: '8px 14px', borderRadius: 8, border: '1.5px solid #e0e7ff', background: 'white', color: '#475569', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
                  View All Related Complaints ▾
                </button>
              </div>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8faff' }}>
                  {['Complaint ID', 'Submitted On', 'Passenger Name', 'From – To / Next Station', 'Complaint Type', 'Duplicate Count', 'Priority', 'Status', 'Action'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: 0.3, whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RELATED.map((r, i) => (
                  <tr key={i} style={{ borderTop: '1px solid #f1f5f9' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#f8faff'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: 12, color: '#4f46e5', fontWeight: 600, fontFamily: 'monospace' }}>{r.id}</span>
                        {r.current && <span style={{ background: '#dcfce7', color: '#15803d', fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 4 }}>Current</span>}
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: 12, color: '#64748b', whiteSpace: 'nowrap' }}>{r.submitted}</td>
                    <td style={{ padding: '12px 16px', fontSize: 13, color: '#1e293b', fontWeight: 500 }}>{r.name}</td>
                    <td style={{ padding: '12px 16px', fontSize: 12, color: '#475569' }}>{r.from} – {r.to}</td>
                    <td style={{ padding: '12px 16px', fontSize: 12, color: '#475569' }}>{r.type}</td>
                    <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 700, color: '#1e1b4b', textAlign: 'center' }}>{r.dupCount}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ background: '#fef2f2', color: '#dc2626', fontWeight: 700, fontSize: 12, padding: '2px 8px', borderRadius: 6 }}>{r.priority}</span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ background: STATUS_STYLE[r.status].bg, color: STATUS_STYLE[r.status].text, fontWeight: 600, fontSize: 12, padding: '2px 8px', borderRadius: 6, whiteSpace: 'nowrap' }}>{r.status}</span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <button style={{ color: '#4f46e5', fontWeight: 600, fontSize: 13, background: 'none', border: 'none', cursor: 'pointer' }}>View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ padding: '12px 24px', borderTop: '1px solid #f1f5f9', fontSize: 12, color: '#64748b' }}>
              Showing 1 to 3 of 18 duplicate complaints
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
