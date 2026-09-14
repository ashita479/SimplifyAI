import React from 'react'
import BrandLogo from './BrandLogo'

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <div className="brand-small">
            <BrandLogo className="logo small" />
            <span>Opportunities</span>
          </div>
          <p className="muted">Organize opportunities, prioritize what matters.</p>
        </div>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#how">How it works</a>
        </div>
      </div>
    </footer>
  )
}
