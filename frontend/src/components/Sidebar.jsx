import React from 'react'
import { NavLink } from 'react-router-dom'
import BrandLogo from './BrandLogo'

const items = [
  {to: '/app/dashboard', label: 'Home', icon: '⌂'},
  {to: '/app/add', label: 'Add Information', icon: '♧'},
  {to: '/app/opportunities', label: 'My Opportunities', icon: '▣'},
  {to: '/app/tasks', label: 'Tasks', icon: '□'},
  {to: '/app/assistant', label: 'AI Assistant', icon: '✦'},
  {to: '/app/profile', label: 'Profile', icon: '♙'},
]

export default function Sidebar(){
  return (
    <aside className="app-sidebar">
      <div className="sidebar-top">
        <div className="brand">
          <BrandLogo className="logo" />
          <div className="brand-text">Opportunities</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {items.map(i=> (
          <NavLink key={i.to} to={i.to} className={({isActive})=>"nav-item" + (isActive? ' active':'')}>
            <span className="nav-ic">{i.icon}</span>
            <span className="nav-label">{i.label}</span>
          </NavLink>
        ))}
      </nav>

    </aside>
  )
}
