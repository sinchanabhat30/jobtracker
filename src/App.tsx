import { useState, useCallback } from 'react'
import { Routes, Route, NavLink, useLocation, Navigate } from 'react-router-dom'
import { getTestChecklist, allTestsPassed, type ChecklistState } from './testChecklist'
import TestChecklistPage from './pages/TestChecklistPage'
import ShipPage from './pages/ShipPage'

const JT_BASE = '/jt'

function Nav({ checklist }: { checklist: ChecklistState }) {
  const shipUnlocked = allTestsPassed(checklist)

  const handleShipClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!shipUnlocked) {
      e.preventDefault()
      return
    }
  }

  return (
    <nav className="nav">
      <div className="nav-inner">
        <NavLink to={JT_BASE} end>Dashboard</NavLink>
        <NavLink to={`${JT_BASE}/07-test`}>Test</NavLink>
        <NavLink
          to={`${JT_BASE}/08-ship`}
          className={!shipUnlocked ? 'locked' : ''}
          onClick={handleShipClick}
          aria-disabled={!shipUnlocked}
        >
          Ship
        </NavLink>
      </div>
    </nav>
  )
}

function ShipGate({
  children,
  checklist,
}: {
  children: React.ReactNode
  checklist: ChecklistState
}) {
  const location = useLocation()
  const shipUnlocked = allTestsPassed(checklist)

  if (location.pathname === `${JT_BASE}/08-ship` && !shipUnlocked) {
    return <Navigate to={`${JT_BASE}/07-test`} replace />
  }

  return <>{children}</>
}

export default function App() {
  const [checklist, setChecklist] = useState(getTestChecklist)

  const onChecklistChange = useCallback((next: ChecklistState) => {
    setChecklist(next)
  }, [])

  return (
    <div className="layout">
      <Nav checklist={checklist} />
      <main className="main">
        <Routes>
          <Route path={JT_BASE} element={<div className="ship-page"><h1>Job Notification Tracker</h1><p>Dashboard</p></div>} />
          <Route path={`${JT_BASE}/07-test`} element={<TestChecklistPage checklist={checklist} onChecklistChange={onChecklistChange} />} />
          <Route
            path={`${JT_BASE}/08-ship`}
            element={
              <ShipGate checklist={checklist}>
                <ShipPage />
              </ShipGate>
            }
          />
        </Routes>
      </main>
    </div>
  )
}
