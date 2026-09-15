import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'

export default function Landing() {
  return (
    <div className="landing-page-shell">
      <Navbar />
      <main className="landing-page-main">
        <Hero />
        <HowItWorks />
      </main>
    </div>
  )
}
