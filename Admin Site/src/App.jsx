import { useState } from 'react'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Complaints from './pages/Complaints.jsx'
import ComplaintHistory from './pages/ComplaintHistory.jsx'
import ComplaintDetails from './pages/ComplaintDetails.jsx'

export default function App() {
  const [page, setPage] = useState('landing')
  const [params, setParams] = useState({})
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const navigate = (target, p = {}) => {
    // Gate all admin pages behind login
    const adminPages = ['dashboard', 'complaints', 'history', 'details']
    if (adminPages.includes(target) && !isLoggedIn) {
      setPage('login')
      setParams({})
      window.scrollTo(0, 0)
      return
    }
    setPage(target)
    setParams(p)
    window.scrollTo(0, 0)
  }

  const login = () => {
    setIsLoggedIn(true)
    setPage('dashboard')
    window.scrollTo(0, 0)
  }

  const logout = () => {
    setIsLoggedIn(false)
    setPage('landing')
    window.scrollTo(0, 0)
  }

  if (page === 'landing')    return <LandingPage navigate={navigate} />
  if (page === 'login')      return <LoginPage navigate={navigate} onLogin={login} />
  if (page === 'dashboard')  return <Dashboard navigate={navigate} onLogout={logout} />
  if (page === 'complaints') return <Complaints navigate={navigate} onLogout={logout} />
  if (page === 'history')    return <ComplaintHistory navigate={navigate} onLogout={logout} />
  if (page === 'details')    return <ComplaintDetails navigate={navigate} params={params} onLogout={logout} />

  return <LandingPage navigate={navigate} />
}
