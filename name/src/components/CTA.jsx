import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function CTA(){
  const nav = useNavigate()
  return (
    <section className="final-cta">
      <div className="cta-inner">
        <div>
          <h2>Stop searching through messages.
          <br/>Start knowing what matters.</h2>
        </div>
        <div>
          <button className="btn primary" onClick={()=>nav('/signup')}>Get Started →</button>
        </div>
      </div>
    </section>
  )
}
