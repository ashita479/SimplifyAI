import React, { useMemo } from 'react'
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

  const userName = useMemo(() => {
    try {
      const savedUser = JSON.parse(localStorage.getItem('user') || '{}')
      if (savedUser && savedUser.name) return savedUser.name
    } catch (err) {
      // ignore malformed local user data
    }

    return 'User'
  }, [loc.pathname])

  const avatarLetter = userName && userName.trim() ? userName.trim().charAt(0).toUpperCase() : 'U'

  return (
    <div className="app-topbar">
      <div className="top-search"><span>⌕</span><input aria-label="Search opportunities" placeholder="Search opportunities..." /></div>
      <div className="tb-right">
        <div className="bell">♧</div>
        <div className="avatar small">{avatarLetter}</div>
        <div className="tb-user">{userName} <span className="caret">▾</span></div>
      </div>
    </div>
  )
}
