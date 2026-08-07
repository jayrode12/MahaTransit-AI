import { useState } from 'react'
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from 'recharts'
import Sidebar from '../components/Sidebar.jsx'
import Topbar from '../components/Topbar.jsx'

const PIE_DATA = [
  { name: 'Line 1 (Versova – Ghatkopar)', value: 75, pct: '42%', color: '#4f46e5' },
  { name: 'Line 2A (Dahisar – DN Nagar)',  value: 46, pct: '26%', color: '#06b6d4' },
  { name: 'Line 7 (Dahisar E – Andheri E)',value: 32, pct: '18%', color: '#22c55e' },
  { name: 'Line 3 (Colaba – SEEPZ)',        value: 25, pct: '14%', color: '#f59e0b' },
]

const BAR_DATA = [
  { name: 'High Priority',   value: 54,  fill: '#ef4444' },
  { name: 'Medium Priority', value: 178, fill: '#f59e0b' },
  { name: 'Low Priority',    value: 124, fill: '#22c55e' },
]

const ACTIVITY = [
  { time: '21 May 2024, 10:24 AM', action: 'Admin Login',      tag: 'blue',   detail: 'Admin logged in to the Mumbai Metro admin panel' },
  { time: '21 May 2024, 10:25 AM', action: 'Status Updated',   tag: 'green',  detail: 'Complaint MMM-2024-05-21-00123 status changed to "Under Investigation"' },
  { time: '21 May 2024, 10:45 AM', action: 'Priority Updated', tag: 'amber',  detail: 'Complaint MMM-2024-05-21-00110 priority changed to "High"' },
  { time: '21 May 2024, 11:05 AM', action: 'Assigned',         tag: 'indigo', detail: 'Complaint MMM-2024-05-21-00145 assigned to Field Officer' },
  { time: '21 May 2024, 11:30 AM', action: 'Status Updated',   tag: 'green',  detail: 'Complaint MMM-2024-05-20-00098 status changed to "Resolved"' },
  { time: '21 May 2024, 11:45 AM', action: 'Admin Logout',     tag: 'red',    detail: 'Admin logged out from the Mumbai Metro admin panel' },
]

const TAG_COLORS = {
  blue:   { bg: '#dbeafe', text: '#1d4ed8' },
  green:  { bg: '#dcfce7', text: '#15803d' },
  amber:  { bg: '#fef9c3', text: '#a16207' },
  indigo: { bg: '#e0e7ff', text: '#4338ca' },
  red:    { bg: '#fee2e2', text: '#b91c1c' },
}

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'white', border: '1px solid #e0e7ff', borderRadius: 8, padding: '8px 14px', fontSize: 13, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
        <div style={{ fontWeight: 600, color: '#1e1b4b' }}>{payload[0].name}</div>
        <div style={{ color: '#64748b' }}>{payload[0].value} complaints</div>
      </div>
    )
  }
  return null
}

export default function Dashboard({ navigate, onLogout }) {
  const [dateLabel] = useState('21 May 2024 – 27 May 2024')

  const stats = [
    { label: 'Total Complaints', value: 612, change: '+14%', up: true,  icon: '📋', accent: '#4f46e5', bg: '#eef2ff' },
    { label: 'Pending Complaints', value: 178, change: '+9%', up: true, icon: '⏳', accent: '#d97706', bg: '#fffbeb' },
    { label: 'High Priority',     value: 54,  change: '+18%', up: true,  icon: '🚨', accent: '#dc2626', bg: '#fef2f2' },
    { label: 'Low Priority',      value: 124, change: '-4%',  up: false, icon: '✅', accent: '#16a34a', bg: '#f0fdf4' },
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f0f4ff' }}>
      <Sidebar currentPage="dashboard" navigate={navigate} onLogout={onLogout} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
        <Topbar currentPage="dashboard" navigate={navigate} onLogout={onLogout} />

        {/* Main content */}
        <div style={{ padding: '32px 36px', flex: 1 }}>
          {/* Page header */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28 }}>
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 800, color: '#1e1b4b', margin: 0 }}>Welcome, Admin</h1>
              <p style={{ color: '#64748b', margin: '4px 0 0', fontSize: 14 }}>Overview of complaints for Mumbai Metro services.</p>
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'white', border: '1.5px solid #e0e7ff', borderRadius: 10,
              padding: '8px 14px', fontSize: 13, color: '#475569', fontWeight: 500, cursor: 'pointer',
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
              {dateLabel}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
            </div>
          </div>

          {/* Stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20, marginBottom: 28 }}>
            {stats.map(({ label, value, change, up, icon, accent, bg }) => (
              <div key={label} style={{ background: 'white', borderRadius: 14, padding: '22px 24px', border: '1px solid #e0e7ff', boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                  <span style={{ color: '#64748b', fontSize: 13, fontWeight: 500 }}>{label}</span>
                  <div style={{ width: 40, height: 40, background: bg, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
                    {icon}
                  </div>
                </div>
                <div style={{ fontSize: 34, fontWeight: 800, color: '#1e1b4b', lineHeight: 1 }}>{value}</div>
                <div style={{ marginTop: 8, fontSize: 12, color: up ? '#16a34a' : '#dc2626', fontWeight: 600 }}>
                  {up ? '↑' : '↓'} {change}{' '}
                  <span style={{ color: '#94a3b8', fontWeight: 400 }}>from last week</span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
            {/* Pie chart */}
            <div style={{ background: 'white', borderRadius: 14, padding: '24px', border: '1px solid #e0e7ff', boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
              <h3 style={{ fontWeight: 700, fontSize: 15, color: '#1e1b4b', margin: '0 0 20px' }}>Pending Complaints by Metro Lines</h3>
              <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
                <ResponsiveContainer width={180} height={180}>
                  <PieChart>
                    <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" stroke="none">
                      {PIE_DATA.map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {PIE_DATA.map(({ name, value, pct, color }) => (
                    <div key={name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                        <div style={{ width: 10, height: 10, borderRadius: '50%', background: color, flexShrink: 0 }} />
                        <span style={{ fontSize: 12, color: '#475569', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name.split('(')[0].trim()}</span>
                      </div>
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexShrink: 0 }}>
                        <span style={{ fontWeight: 700, fontSize: 13, color: '#1e1b4b' }}>{value}</span>
                        <span style={{ background: `${color}20`, color, fontWeight: 600, fontSize: 11, padding: '1px 7px', borderRadius: 6 }}>{pct}</span>
                      </div>
                    </div>
                  ))}
                  <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: 10, fontSize: 13, color: '#64748b' }}>
                    Total Pending: <strong style={{ color: '#1e1b4b' }}>178</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Bar chart */}
            <div style={{ background: 'white', borderRadius: 14, padding: '24px', border: '1px solid #e0e7ff', boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
              <h3 style={{ fontWeight: 700, fontSize: 15, color: '#1e1b4b', margin: '0 0 20px' }}>Pending Complaints by Priority</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={BAR_DATA} barSize={48}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8faff' }} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {BAR_DATA.map((e, i) => <Cell key={i} fill={e.fill} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Activity log */}
          <div style={{ background: 'white', borderRadius: 14, border: '1px solid #e0e7ff', boxShadow: '0 1px 8px rgba(0,0,0,0.04)', overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #f1f5f9' }}>
              <h3 style={{ fontWeight: 700, fontSize: 15, color: '#1e1b4b', margin: 0 }}>Recent Actions / Trigger Log</h3>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8faff' }}>
                  {['Time', 'Action', 'Details'].map(h => (
                    <th key={h} style={{ padding: '12px 24px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ACTIVITY.map(({ time, action, tag, detail }, i) => (
                  <tr key={i} style={{ borderTop: '1px solid #f1f5f9' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#f8faff'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '14px 24px', fontSize: 13, color: '#64748b', whiteSpace: 'nowrap' }}>{time}</td>
                    <td style={{ padding: '14px 24px' }}>
                      <span style={{
                        background: TAG_COLORS[tag].bg, color: TAG_COLORS[tag].text,
                        fontWeight: 600, fontSize: 12, padding: '3px 10px', borderRadius: 6,
                      }}>
                        {action}
                      </span>
                    </td>
                    <td style={{ padding: '14px 24px', fontSize: 13, color: '#475569' }}>{detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ textAlign: 'center', padding: '16px', color: '#94a3b8', fontSize: 12 }}>
          © 2024 Mumbai Metro. All rights reserved.
        </div>
      </div>
    </div>
  )
}
