import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BrandLogo from './BrandLogo'

export default function Navbar(){
  const nav = useNavigate()
  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="brand" onClick={()=>nav('/')}>
          <BrandLogo className="brand-mark" />
          <span className="brand-text">Opportunities</span>
        </div>
        <nav className="nav-links">
          <a href="#how">How it works</a>
          <a href="#about">About</a>
          <Link to="/login" className="link">Login</Link>
          <Link to="/signup" className="btn primary">Get Started</Link>
        </nav>
      </div>
    </header>
  )
}
