import React from 'react'

const features = [
  {title: 'Everything in one place', desc: 'Turn scattered opportunity information into organized listings.'},
  {title: 'Personalized for you', desc: 'See how well each opportunity matches your profile.'},
  {title: 'Know what matters', desc: 'Get clear priorities based on match, eligibility and deadlines.'}
]

export default function Features(){
  return (
    <section className="features">
      <h3>Why Opportunities?</h3>
      <div className="feature-grid">
        {features.map((f,i)=> (
          <div className="feature-card" key={i}>
            <div className="f-icon">✓</div>
            <h4>{f.title}</h4>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
