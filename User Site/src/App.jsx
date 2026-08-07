import { useState } from 'react'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import NewComplaint from './pages/NewComplaint'
import History from './pages/History'
import ComplaintDetails from './pages/ComplaintDetails'

const PROTECTED = ['dashboard', 'new-complaint', 'history', 'complaint-details']

export default function App() {
  const [page, setPage] = useState('landing')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [selectedComplaintId, setSelectedComplaintId] = useState('CMP-2024-0051')
  const [redirectAfterLogin, setRedirectAfterLogin] = useState('dashboard')

  function navigate(target) {
    if (PROTECTED.includes(target) && !isLoggedIn) {
      setRedirectAfterLogin(target)
      setPage('login')
    } else {
      setPage(target)
    }
    window.scrollTo(0, 0)
  }

  function handleLogin() {
    setIsLoggedIn(true)
    setPage(redirectAfterLogin)
    window.scrollTo(0, 0)
  }

  function handleLogout() {
    setIsLoggedIn(false)
    setPage('landing')
    window.scrollTo(0, 0)
  }

  function viewComplaint(id) {
    setSelectedComplaintId(id)
    navigate('complaint-details')
  }

  if (page === 'landing') return <Landing onNavigate={navigate} />
  if (page === 'login') return <Login onNavigate={navigate} onLogin={handleLogin} />
  if (page === 'register') return <Register onNavigate={navigate} onLogin={handleLogin} />
  if (page === 'dashboard') return <Dashboard onNavigate={navigate} onViewComplaint={viewComplaint} onLogout={handleLogout} />
  if (page === 'new-complaint') return <NewComplaint onNavigate={navigate} onLogout={handleLogout} />
  if (page === 'history') return <History onNavigate={navigate} onViewComplaint={viewComplaint} onLogout={handleLogout} />
  if (page === 'complaint-details') return <ComplaintDetails complaintId={selectedComplaintId} onNavigate={navigate} onLogout={handleLogout} />

  return null
}
