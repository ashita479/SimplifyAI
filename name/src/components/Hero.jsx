import React from 'react'
import Illustration from './Illustration'
import { useNavigate } from 'react-router-dom'

export default function Hero(){
  const nav = useNavigate()
  return (
    <section className="hero landing-hero">
      <div className="hero-left">
        <div className="hero-badge">
          <span className="badge-icon">✦</span>
          <span>Smarter Information</span>
          <span className="badge-arrow">→</span>
          <span>Better Opportunities</span>
        </div>

        <h1>
          <span className="hero-title-line">Too much information.</span>
          <span className="hero-title-line hero-title-gradient">Too many opportunities.</span>
        </h1>

        <p className="lead">Let AI figure out what actually matters to you.</p>
        <p className="muted">Paste your opportunities, and let our AI organize, match and prioritize them based on your profile.</p>

        <div className="hero-cta">
          <button className="btn primary" onClick={()=>nav('/signup')}>
            Get Started <span>→</span>
          </button>
          <a className="link" href="#how">See how it works</a>
        </div>
      </div>

      <div className="hero-right">
        <Illustration />
      </div>
    </section>
  )
}
