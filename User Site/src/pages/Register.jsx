import { useState } from 'react'
import cityscapeImg from '@/imports/image-6.png'

export default function Register({ onNavigate, onLogin }) {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '', confirm: '' })
  const [showPass, setShowPass] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  function handleSubmit(e) {
    e.preventDefault()
    onLogin ? onLogin() : onNavigate('dashboard')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', fontFamily: "'Inter',sans-serif" }}>
      {/* Left panel */}
      <div style={{
        width: '42%', minHeight: '100vh',
        background: 'linear-gradient(160deg, #3730A3 0%, #4F46E5 50%, #6366F1 100%)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '40px 40px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -80, right: -80, width: 260, height: 260, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
        <div style={{ position: 'absolute', bottom: 40, left: -60, width: 220, height: 220, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />

        <div style={{ textAlign: 'center', marginBottom: 32, zIndex: 1 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 14, background: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 14px', border: '1.5px solid rgba(255,255,255,0.3)',
          }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="7" width="20" height="8" rx="2" stroke="white" strokeWidth="1.8" fill="none"/>
              <circle cx="7" cy="11" r="1.2" fill="white"/>
              <circle cx="17" cy="11" r="1.2" fill="white"/>
              <path d="M3 17l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </div>
          <h1 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 24, color: 'white', marginBottom: 6 }}>MahaTransit AI</h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13 }}>Complaint Management System</p>
        </div>

        <div style={{ width: '100%', maxWidth: 300, borderRadius: 14, overflow: 'hidden', zIndex: 1 }}>
          <img src={cityscapeImg} alt="Mumbai metro cityscape" style={{ width: '100%', display: 'block' }} />
        </div>

        <div style={{ marginTop: 28, zIndex: 1 }}>
          {[
            ['✓', 'AI-powered complaint categorization'],
            ['✓', 'Real-time status tracking'],
            ['✓', 'Route to the right authority instantly'],
          ].map(([icon, text]) => (
            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 22, height: 22, borderRadius: '50%',
                background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, color: 'white', fontSize: 11, fontWeight: 700,
              }}>
                {icon}
              </div>
              <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13 }}>{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel – form */}
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '40px 48px', background: '#F8FAFF', overflowY: 'auto',
      }}>
        <div style={{ width: '100%', maxWidth: 440 }}>
          <div style={{ marginBottom: 28 }}>
            <h2 style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 26, color: '#1E293B', marginBottom: 6 }}>
              Create your account
            </h2>
            <p style={{ color: '#64748B', fontSize: 13.5 }}>Join Mumbai's transit complaint platform</p>
          </div>

          <form onSubmit={handleSubmit}>
            <FormField label="Full Name" type="text" value={form.name} onChange={set('name')} placeholder="Rahul Sharma" required />
            <FormField label="Email Address" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" required />
            <FormField label="Mobile Number" type="tel" value={form.mobile} onChange={set('mobile')} placeholder="+91 98765 43210" required />

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={set('password')}
                  placeholder="Create a strong password"
                  required
                  style={{
                    width: '100%', padding: '11px 42px 11px 14px', borderRadius: 10,
                    border: '1.5px solid #E2E8F0', background: 'white',
                    fontSize: 14, color: '#1E293B', outline: 'none',
                    boxSizing: 'border-box', fontFamily: "'Inter',sans-serif",
                  }}
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                  </svg>
                </button>
              </div>
            </div>

            <FormField label="Confirm Password" type="password" value={form.confirm} onChange={set('confirm')} placeholder="Re-enter password" required />

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 24, marginTop: 8 }}>
              <input type="checkbox" required style={{ marginTop: 2, accentColor: '#4F46E5', flexShrink: 0 }} />
              <span style={{ fontSize: 12.5, color: '#64748B', lineHeight: 1.5 }}>
                I agree to the{' '}
                <button type="button" style={{ background: 'none', border: 'none', color: '#4F46E5', fontWeight: 600, cursor: 'pointer', fontSize: 12.5 }}>Terms of Service</button>
                {' '}and{' '}
                <button type="button" style={{ background: 'none', border: 'none', color: '#4F46E5', fontWeight: 600, cursor: 'pointer', fontSize: 12.5 }}>Privacy Policy</button>
              </span>
            </div>

            <button
              type="submit"
              style={{
                width: '100%', padding: '13px', borderRadius: 10, border: 'none',
                background: '#4F46E5', color: 'white',
                fontWeight: 700, fontSize: 15,
                cursor: 'pointer', fontFamily: "'Inter',sans-serif",
                boxShadow: '0 6px 20px rgba(79,70,229,0.3)',
              }}
            >
              Create Account
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13.5, color: '#64748B' }}>
            Already have an account?{' '}
            <button
              onClick={() => onNavigate('login')}
              style={{ background: 'none', border: 'none', color: '#4F46E5', fontWeight: 600, cursor: 'pointer', fontSize: 13.5, fontFamily: "'Inter',sans-serif" }}
            >
              Sign in
            </button>
          </p>
          <div style={{ textAlign: 'center', marginTop: 12 }}>
            <button
              onClick={() => onNavigate('landing')}
              style={{ background: 'none', border: 'none', color: '#94A3B8', fontSize: 12.5, cursor: 'pointer', fontFamily: "'Inter',sans-serif" }}
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function FormField({ label, type, value, onChange, placeholder, required }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        style={{
          width: '100%', padding: '11px 14px', borderRadius: 10,
          border: '1.5px solid #E2E8F0', background: 'white',
          fontSize: 14, color: '#1E293B', outline: 'none',
          boxSizing: 'border-box', fontFamily: "'Inter',sans-serif",
        }}
      />
    </div>
  )
}
