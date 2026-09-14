import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import opportunities from '../../data/opportunities'

export default function OpportunityDetails(){
  const { id } = useParams()
  const nav = useNavigate()
  const opp = opportunities.find(o=>o.id===id)
  const [status, setStatus] = useState(opp ? opp.status : 'New')
  const [saved, setSaved] = useState(false)

  if(!opp) return <div>Opportunity not found</div>

  function markApplied(){ setStatus('Applied') }
  function toggleSave(){ setSaved(s=>!s) }

  return (
    <div className="opp-details">
      <button className="btn" onClick={()=>nav('/app/opportunities')}>← Back to Opportunities</button>
      <h2>{opp.title}</h2>
      <div className="muted">{opp.organization} • <span className="type-badge">{opp.type}</span></div>

      <div className="detail-row">
        <div className="detail-left">
          <div className="stat-line"><strong>Deadline:</strong> {opp.deadline}</div>
          <div className="stat-line"><strong>Match:</strong> {opp.matchPercentage}%</div>
          <div className="stat-line"><strong>Priority:</strong> <span className={`priority ${opp.priority.toLowerCase()}`}>{opp.priority}</span></div>

          <h4>Why this matches you</h4>
          <ul>
            <li>Your skills: {opp.skills.join(', ')}</li>
            <li>Your branch/year: Computer Engineering, 2nd Year</li>
            <li>Your interests: Web Development, AI</li>
          </ul>

          <h4>Eligibility</h4>
          <p className="muted">{opp.eligibility}</p>

          <h4>Required / Recommended Skills</h4>
          <div className="chips">
            {opp.skills.map(s=>(<span key={s} className="chip selected">{s}</span>))}
          </div>

          <h4>About this Opportunity</h4>
          <p>{opp.description}</p>

          <h4>Your Action Plan</h4>
          <ol>
            <li>Review eligibility</li>
            <li>Prepare resume</li>
            <li>Complete application</li>
            <li>Submit before deadline</li>
          </ol>

          <div className="detail-actions">
            <a className="btn primary" href={opp.link}>Apply Now</a>
            <button className="btn" onClick={markApplied}>Mark as Applied</button>
            <button className="btn" onClick={toggleSave}>{saved? 'Unsave': 'Save Opportunity'}</button>
          </div>
        </div>

        <aside className="detail-side">
          <h4>Similar Opportunities</h4>
          {opportunities.filter(o=>o.type===opp.type && o.id!==opp.id).slice(0,3).map(s=> (
            <div key={s.id} className="sim-card" onClick={()=>nav(`/app/opportunities/${s.id}`)}>
              <div className="sim-title">{s.title}</div>
              <div className="muted small">{s.organization} • {s.matchPercentage}%</div>
            </div>
          ))}
        </aside>
      </div>
    </div>
  )
}
