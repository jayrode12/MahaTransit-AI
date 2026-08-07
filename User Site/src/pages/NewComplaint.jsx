import { useState } from 'react'
import AppLayout from '../components/AppLayout'

const metroLines = [
  { id: '1', label: 'Line 1 (Versova–Ghatkopar)', stations: ['Versova','D.N. Nagar','Azad Nagar','Andheri','Western Express Hwy','Chakala','Airport Road','Marol Naka','Saki Naka','Asalpha','Jagruti Nagar','Ghatkopar'] },
  { id: '2A', label: 'Line 2A (Dahisar–DN Nagar)', stations: ['Dahisar','Anand Nagar','Kandivali','Poisar','Borivali (East)','Mandapeshwar','Eksar','Goregaon','Malad','Oshiwara','DN Nagar'] },
  { id: '7', label: 'Line 7 (Dahisar–Andheri E)', stations: ['Dahisar (East)','Devipada','Magathane','Rajiv Gandhi Nagar','Akurli','Kurar','Dindoshi','Goregaon (E)','Malad (E)','Andheri (E)'] },
]

const busRoutes = [
  { number: 'BEST 604', route: 'Colaba Depot – Borivali Station', via: 'Via: Dadar, Sion, Kurla, Ghatkopar' },
  { number: 'BEST 221', route: 'Bandra Station – Andheri Station', via: 'Via: Santacruz, Vile Parle' },
  { number: 'BEST 310', route: 'Dadar TT – Borivali West', via: 'Via: Dharavi, Kurla, Ghatkopar, Mulund' },
  { number: 'BEST 125', route: 'CST – Andheri', via: 'Via: Dadar, Mahim, Bandra, Santacruz' },
]

const localLines = [
  { id: 'WR', label: 'Western Line', directions: ['Churchgate → Virar','Virar → Churchgate'], stations: ['Churchgate','Marine Lines','Grant Road','Mumbai Central','Dadar','Bandra','Andheri','Malad','Borivali','Virar'] },
  { id: 'CR', label: 'Central Line', directions: ['CSMT → Kasara','Kasara → CSMT'], stations: ['CSMT','Byculla','Dadar','Sion','Kurla','Ghatkopar','Thane','Dombivli','Kalyan'] },
  { id: 'HR', label: 'Harbour Line', directions: ['CSMT → Panvel','Panvel → CSMT'], stations: ['CSMT','Wadala Road','Kurla','Chembur','Mankhurd','Vashi','Belapur','Panvel'] },
]

export default function NewComplaint({ onNavigate, onLogout }) {
  const [transport, setTransport] = useState('Metro')
  const [metroLine, setMetroLine] = useState(metroLines[0].id)
  const [metroStation, setMetroStation] = useState('')
  const [busNumber, setBusNumber] = useState(busRoutes[0].number)
  const [busStop, setBusStop] = useState('')
  const [localLine, setLocalLine] = useState(localLines[0].id)
  const [localDir, setLocalDir] = useState('')
  const [localStation, setLocalStation] = useState('')
  const [trainType, setTrainType] = useState('Slow Local')
  const [description, setDescription] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const selectedMetroLine = metroLines.find((l) => l.id === metroLine) ?? metroLines[0]
  const selectedBusRoute = busRoutes.find((b) => b.number === busNumber) ?? busRoutes[0]
  const selectedLocalLine = localLines.find((l) => l.id === localLine) ?? localLines[0]

  function handleSubmit() {
    setSubmitted(true)
    setTimeout(() => { onNavigate('history') }, 2200)
  }

  if (submitted) {
    return (
      <AppLayout currentPage="new-complaint" onNavigate={onNavigate} onLogout={onLogout}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 400, textAlign: 'center' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 24, color: '#1E293B', marginBottom: 8 }}>Complaint Submitted!</h2>
          <p style={{ color: '#64748B', fontSize: 14, marginBottom: 16 }}>AI is now processing and categorizing your complaint.</p>
          <div style={{ padding: '8px 18px', borderRadius: 10, background: '#EEF2FF', color: '#4F46E5', fontFamily: 'monospace', fontSize: 14, fontWeight: 600 }}>
            CMP-2024-{String(Math.floor(Math.random() * 98) + 52).padStart(4, '0')}
          </div>
          <p style={{ fontSize: 12, color: '#94A3B8', marginTop: 16 }}>Redirecting to History…</p>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout currentPage="new-complaint" onNavigate={onNavigate} onLogout={onLogout}>
      <h1 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 24, color: '#1E293B', marginBottom: 4 }}>New Complaint</h1>
      <p style={{ fontSize: 13.5, color: '#64748B', marginBottom: 24 }}>Please provide the details of your complaint</p>

      {/* Step 1 */}
      <Card title="1. Select Transport Type">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
          {[
            { id: 'Metro', label: 'Metro', desc: 'Report issues related to metro services' },
            { id: 'Bus', label: 'Bus', desc: 'Report issues related to bus services' },
            { id: 'Railway', label: 'Railway (Mumbai Local)', desc: 'Report issues related to Mumbai local train services' },
          ].map((t) => {
            const active = transport === t.id
            return (
              <button key={t.id} onClick={() => setTransport(t.id)} style={{
                display: 'flex', alignItems: 'center', gap: 14, padding: '16px',
                borderRadius: 12, cursor: 'pointer', textAlign: 'left',
                border: active ? '2px solid #4F46E5' : '1.5px solid #E2E8F0',
                background: active ? '#EEF2FF' : 'white',
              }}>
                <div style={{ width: 44, height: 44, borderRadius: 11, background: active ? '#C7D2FE' : '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <TransportIcon type={t.id} active={active} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: '#1E293B', marginBottom: 4 }}>{t.label}</div>
                  <div style={{ fontSize: 11.5, color: '#94A3B8', lineHeight: 1.4 }}>{t.desc}</div>
                </div>
                <div style={{ width: 16, height: 16, borderRadius: '50%', border: `2px solid ${active ? '#4F46E5' : '#CBD5E1'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {active && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4F46E5' }} />}
                </div>
              </button>
            )
          })}
        </div>
      </Card>

      {/* Step 2 */}
      <Card title={transport === 'Metro' ? '2. Metro Details' : transport === 'Bus' ? '2. Bus Details' : '2. Mumbai Local Details'}>
        {transport === 'Metro' && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 12 }}>
              <Select label="Line Number*" value={metroLine} onChange={setMetroLine} options={metroLines.map((l) => ({ value: l.id, label: `Line ${l.id} (${l.label.split('(')[1]}` }))} />
              <Select label="Route / Direction*" value={metroLine} onChange={setMetroLine} options={metroLines.map((l) => ({ value: l.id, label: l.label.split('(')[1]?.replace(')','') ?? l.label }))} />
              <Select label="Next Station / Location*" value={metroStation} onChange={setMetroStation} options={selectedMetroLine.stations.map((s) => ({ value: s, label: s }))} />
            </div>
            <InfoBar parts={[`Line ${metroLine} (${selectedMetroLine.label.split('(')[1]?.replace(')','') ?? ''})`, `Station: ${metroStation || 'Not selected'}`]} />
          </>
        )}

        {transport === 'Bus' && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 10 }}>
              <Select label="Bus Number*" value={busNumber} onChange={setBusNumber} options={busRoutes.map((b) => ({ value: b.number, label: b.number }))} />
              <div>
                <label style={labelStyle}>Route / Origin–Destination*</label>
                <div style={{ ...inputDisplayStyle }}>{selectedBusRoute.route}</div>
              </div>
              <div>
                <label style={labelStyle}>Via (Route Path)</label>
                <div style={{ ...inputDisplayStyle, color: '#94A3B8' }}>{selectedBusRoute.via}</div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 10 }}>
              <Select label="Boarding Stop*" value={busStop} onChange={setBusStop} options={['Dadar TT','Kurla Station','Bandra Station','Andheri Station','Borivali Station'].map((s) => ({ value: s, label: s }))} />
              <Select label="Next Stop*" value="" onChange={() => {}} options={['Matunga Road','Sion','Kurla','Dadar'].map((s) => ({ value: s, label: s }))} />
              <Select label="Bus Type" value="AC" onChange={() => {}} options={['AC','Non-AC','Electric','Mini'].map((s) => ({ value: s, label: s }))} />
              <Select label="Direction*" value="Towards Borivali" onChange={() => {}} options={['Towards Borivali','Towards Colaba','Towards Andheri'].map((s) => ({ value: s, label: s }))} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 14, marginBottom: 10 }}>
              <Input label="Date of Journey*" type="date" value="2024-05-21" onChange={() => {}} />
              <Input label="Time of Journey*" type="time" value="09:15" onChange={() => {}} />
            </div>
            <InfoBar parts={[`Bus No. ${busNumber}`, selectedBusRoute.route, busStop || 'Select stop']} />
          </>
        )}

        {transport === 'Railway' && (
          <>
            <InfoBar parts={['Select line and train details to help us identify your journey']} info />
            <div style={{ height: 12 }} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 10 }}>
              <Select label="Local Line*" value={localLine} onChange={setLocalLine} options={localLines.map((l) => ({ value: l.id, label: l.label }))} />
              <Select label="Direction*" value={localDir} onChange={setLocalDir} options={selectedLocalLine.directions.map((d) => ({ value: d, label: d }))} />
              <Select label="Train Type" value={trainType} onChange={setTrainType} options={['Slow Local','Fast Local','Semi-Fast','Express'].map((s) => ({ value: s, label: s }))} />
              <Input label="Train Number (Optional)" placeholder="e.g., 5123" value="" onChange={() => {}} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 10 }}>
              <Select label="Boarding Station*" value={localStation} onChange={setLocalStation} options={selectedLocalLine.stations.map((s) => ({ value: s, label: s }))} />
              <Select label="Next Station*" value="" onChange={() => {}} options={selectedLocalLine.stations.map((s) => ({ value: s, label: s }))} />
              <Input label="Date of Journey*" type="date" value="2024-05-21" onChange={() => {}} />
              <Input label="Time of Journey*" type="time" value="08:45" onChange={() => {}} />
            </div>
            <InfoBar parts={[selectedLocalLine.label, localDir || 'Select direction', localStation || 'Select station', trainType]} />
          </>
        )}
      </Card>

      {/* Step 3 */}
      <Card title="3. Complaint Details">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div>
            <label style={labelStyle}>Add Images (Optional)</label>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <label style={{
                width: 112, height: 88, border: '2px dashed #C7D2FE', borderRadius: 12,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', background: '#F8FAFF', gap: 4,
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/>
                  <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
                </svg>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#4F46E5' }}>Click to upload</span>
                <span style={{ fontSize: 10, color: '#94A3B8' }}>PNG, JPG (Max 5MB)</span>
                <input type="file" accept="image/*" multiple style={{ display: 'none' }} />
              </label>
            </div>
          </div>
          <div>
            <label style={labelStyle}>Describe your complaint*</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write details of your complaint..."
              rows={5}
              style={{
                width: '100%', padding: '10px 13px', borderRadius: 10,
                border: '1.5px solid #E2E8F0', background: 'white',
                fontSize: 13.5, color: '#1E293B', outline: 'none', resize: 'none',
                boxSizing: 'border-box', fontFamily: "'Inter',sans-serif",
              }}
            />
            <div style={{ textAlign: 'right', fontSize: 11, color: '#94A3B8', marginTop: 3 }}>{description.length}/1000</div>
          </div>
        </div>

        {/* Voice recording */}
        <div style={{
          marginTop: 14, padding: '14px 16px', borderRadius: 12,
          border: '1px solid #E2E8F0', background: '#F8FAFF',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4F46E5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                <line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: '#1E293B' }}>Voice Complaint <span style={{ fontSize: 12, color: '#94A3B8', fontWeight: 400 }}>(Optional)</span></div>
              <div style={{ fontSize: 12, color: '#94A3B8' }}>Tap the mic to record your complaint</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 12, color: '#94A3B8' }}>00:00 / 02:00</span>
            <div style={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              {Array.from({ length: 22 }).map((_, i) => (
                <div key={i} style={{ width: 2, borderRadius: 2, background: '#D4D4F4', height: 4 + Math.sin(i) * 8 + 4 }} />
              ))}
            </div>
            <button style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 14px', borderRadius: 8,
              border: '1.5px solid #4F46E5', color: '#4F46E5',
              background: 'white', fontWeight: 600, fontSize: 12.5,
              cursor: 'pointer', fontFamily: "'Inter',sans-serif",
            }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
              </svg>
              Start Recording
            </button>
          </div>
        </div>
      </Card>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
        <button
          onClick={handleSubmit}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '13px 28px', borderRadius: 12, border: 'none',
            background: '#4F46E5', color: 'white',
            fontWeight: 700, fontSize: 14.5,
            cursor: 'pointer', fontFamily: "'Inter',sans-serif",
            boxShadow: '0 6px 20px rgba(79,70,229,0.35)',
          }}
        >
          Submit Complaint
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
          </svg>
        </button>
      </div>
    </AppLayout>
  )
}

function Card({ title, children }) {
  return (
    <div style={{
      background: 'white', borderRadius: 16, border: '1px solid #E8EEFF',
      padding: '20px 24px', marginBottom: 16,
      boxShadow: '0 1px 6px rgba(79,70,229,0.05)',
    }}>
      <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 15, color: '#1E293B', marginBottom: 16 }}>{title}</h2>
      {children}
    </div>
  )
}

const labelStyle = { display: 'block', fontSize: 12.5, fontWeight: 600, color: '#374151', marginBottom: 5 }

const inputDisplayStyle = {
  padding: '9px 12px', borderRadius: 8, border: '1px solid #E2E8F0',
  background: '#F8FAFF', fontSize: 13, color: '#1E293B',
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%', padding: '9px 12px', borderRadius: 8,
          border: '1px solid #E2E8F0', background: 'white',
          fontSize: 13, color: '#1E293B', outline: 'none',
          fontFamily: "'Inter',sans-serif",
        }}
      >
        <option value="">Select…</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}

function Input({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%', padding: '9px 12px', borderRadius: 8,
          border: '1px solid #E2E8F0', background: 'white',
          fontSize: 13, color: '#1E293B', outline: 'none',
          boxSizing: 'border-box', fontFamily: "'Inter',sans-serif",
        }}
      />
    </div>
  )
}

function InfoBar({ parts, info }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap',
      padding: '9px 14px', borderRadius: 8,
      background: '#EEF2FF', border: '1px solid #C7D2FE',
      color: '#4F46E5', fontSize: 12,
    }}>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      {info ? (
        <span>{parts[0]}</span>
      ) : (
        parts.map((p, i) => (
          <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {i > 0 && <span style={{ color: '#A5B4FC' }}>·</span>}
            {p}
          </span>
        ))
      )}
    </div>
  )
}

function TransportIcon({ type, active }) {
  const c = active ? '#4F46E5' : '#64748B'
  if (type === 'Metro') return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      <circle cx="9" cy="16" r="1" fill={c} stroke="none"/><circle cx="15" cy="16" r="1" fill={c} stroke="none"/>
    </svg>
  )
  if (type === 'Bus') return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 6v6M3 6l9-4 9 4v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z"/>
      <circle cx="8" cy="18" r="1.5"/><circle cx="16" cy="18" r="1.5"/>
    </svg>
  )
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="14" rx="2"/><path d="M4 12h16"/><path d="M12 4v8"/>
      <circle cx="8" cy="15" r="1" fill={c} stroke="none"/><circle cx="16" cy="15" r="1" fill={c} stroke="none"/>
    </svg>
  )
}
