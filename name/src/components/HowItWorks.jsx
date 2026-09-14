import React from 'react'

const steps = [
  {
    title: 'Paste',
    desc: 'Drop in information from WhatsApp, emails, Telegram, college groups or websites.',
    icon: 'clipboard',
    accent: 'blue'
  },
  {
    title: 'Organize',
    desc: 'AI extracts deadlines, eligibility, skills and other important details.',
    icon: 'grid',
    accent: 'green'
  },
  {
    title: 'Match',
    desc: 'Your opportunities are compared with your skills, interests and goals.',
    icon: 'spark',
    accent: 'purple'
  },
  {
    title: 'Prioritize',
    desc: 'See what is worth pursuing first and take action.',
    icon: 'heart',
    accent: 'pink'
  }
]

const iconMarkup = {
  clipboard: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="14" y="9" width="20" height="28" rx="3" fill="none" stroke="currentColor" strokeWidth="2.8"/>
      <path d="M19 9V6.8A1.8 1.8 0 0 1 20.8 5h6.4A1.8 1.8 0 0 1 29 6.8V9" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"/>
      <path d="M18 19.5h12M18 24.5h12M18 29.5h8" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"/>
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="12" y="13" width="12" height="16" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2.8"/>
      <rect x="26" y="13" width="10" height="6" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2.8"/>
      <path d="M16 32h20M26 22h10M12 23h5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"/>
      <rect x="12" y="29" width="24" height="6" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2.8"/>
    </svg>
  ),
  spark: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 8v8.5M24 31.5V40M8 24h8.5M31.5 24H40M14 14l6 6M28 28l6 6M28 14l6 6M14 28l6 6" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="24" cy="24" r="5.5" fill="none" stroke="currentColor" strokeWidth="2.8"/>
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 36s-12.5-7.6-15.5-14.2C6.3 17.8 8.6 11 15.1 11c3.5 0 5.4 1.7 8.9 5.1 3.5-3.4 5.4-5.1 8.9-5.1 6.5 0 8.8 6.8 6.6 10.8C36.5 28.4 24 36 24 36Z" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round"/>
    </svg>
  )
}

export default function HowItWorks(){
  return (
    <section id="how" className="how">
      <div className="how-inner">
        <h2>How it works</h2>
        <p className="how-subtitle">From messy information to a clear action plan — in just a few steps.</p>

        <div className="steps">
          {steps.map((s, i) => (
            <div className="step" key={i}>
              <div className={`step-icon ${s.accent}`} aria-hidden="true">
                {iconMarkup[s.icon]}
              </div>
              <div className="step-header">
                <span className="step-number">{i + 1}.</span>
                <h3>{s.title}</h3>
              </div>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
