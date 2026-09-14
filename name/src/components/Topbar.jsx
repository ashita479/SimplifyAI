import React from 'react'
import { useLocation } from 'react-router-dom'

const titleMap = {
  '/app/dashboard': 'Dashboard',
  '/app/add': 'Add Information',
  '/app/opportunities': 'My Opportunities',
  '/app/tasks': 'Tasks',
  '/app/assistant': 'AI Assistant',
  '/app/profile': 'Profile',
}

export default function Topbar(){
  const loc = useLocation()
  const title = titleMap[loc.pathname] || 'Dashboard'

  return (
    <div className="app-topbar">
      <div className="top-search"><span>⌕</span><input aria-label="Search opportunities" placeholder="Search opportunities..." /></div>
      <div className="tb-right">
        <div className="bell">♧</div>
        <div className="avatar small">A</div>
        <div className="tb-user">Ashita <span className="caret">▾</span></div>
      </div>
    </div>
  )
}
