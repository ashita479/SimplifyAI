import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export default function OpportunityDetails(){
  const { id } = useParams()
  const nav = useNavigate()
  const [opp, setOpp] = useState(null)
  const [status, setStatus] = useState('New')
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(Boolean(id))

  useEffect(() => {
    if (!id) {
      setOpp(null)
      setLoading(false)
      return
    }

    let active = true

    async function loadOpportunity(){
      const token = localStorage.getItem('token')
      if (!token) {
        if (active) {
          setOpp(null)
          setLoading(false)
        }
        return
      }

      try {
        const res = await fetch(`http://localhost:5000/api/opportunities/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await res.json().catch(() => null)

        if (!active) return

        if (!res.ok) {
          if (res.status === 404) {
            setOpp(null)
          } else {
            setOpp(null)
          }
          setLoading(false)
          return
        }

        setOpp(data)
        setStatus('New')
      } catch (err) {
        if (active) {
          setOpp(null)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadOpportunity()
    return () => { active = false }
  }, [id])

  if (!id) return <div>Opportunity not found</div>
  if (loading) return <div>Loading opportunity...</div>
  if (!opp) return <div>Opportunity not found</div>

  function markApplied(){ setStatus('Applied') }
  function toggleSave(){ setSaved(s=>!s) }

  const displayDeadline = opp.deadline ? new Date(opp.deadline).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : 'No deadline'
  const score = Number(opp.matchScore ?? opp.matchPercentage ?? 0)
  const priority = String(opp.priority || 'Low')
  const skills = Array.isArray(opp.skills) ? opp.skills : []
  const eligibility = Array.isArray(opp.eligibility) ? opp.eligibility.join(', ') : (opp.eligibility || '')

  return (
    <div className="opp-details">
      <button className="btn" onClick={()=>nav('/app/opportunities')}>← Back to Opportunities</button>
      <h2>{opp.title}</h2>
      <div className="muted">{opp.organization} • <span className="type-badge">{opp.type}</span></div>

      <div className="detail-row">
        <div className="detail-left">
          <div className="stat-line"><strong>Deadline:</strong> {displayDeadline}</div>
          <div className="stat-line"><strong>Match:</strong> {Number.isFinite(score) ? `${Math.round(score)}%` : '0%'}</div>
          <div className="stat-line"><strong>Priority:</strong> <span className={`priority ${priority.toLowerCase()}`}>{priority}</span></div>

          <h4>Why this matches you</h4>
          <ul>
            <li>Your skills: {skills.join(', ') || 'Not provided'}</li>
            <li>Your branch/year: Computer Engineering, 2nd Year</li>
            <li>Your interests: Web Development, AI</li>
          </ul>

          <h4>Eligibility</h4>
          <p className="muted">{eligibility || 'Not specified'}</p>

          <h4>Required / Recommended Skills</h4>
          <div className="chips">
            {skills.length ? skills.map(s=>(<span key={s} className="chip selected">{s}</span>)) : <span className="chip">No skills listed</span>}
          </div>

          <h4>About this Opportunity</h4>
          <p>{opp.description || 'No description available.'}</p>

          <h4>Your Action Plan</h4>
          <ol>
            <li>Review eligibility</li>
            <li>Prepare resume</li>
            <li>Complete application</li>
            <li>Submit before deadline</li>
          </ol>

          <div className="detail-actions">
            <a className="btn primary" href={opp.link || '#'} target={opp.link ? '_blank' : undefined} rel={opp.link ? 'noreferrer' : undefined}>Apply Now</a>
            <button className="btn" onClick={markApplied}>Mark as Applied</button>
            <button className="btn" onClick={toggleSave}>{saved? 'Unsave': 'Save Opportunity'}</button>
          </div>
        </div>

        <aside className="detail-side">
          <h4>Similar Opportunities</h4>
          <div className="sim-card" onClick={()=>nav('/app/opportunities')}>
            <div className="sim-title">Back to My Opportunities</div>
            <div className="muted small">Return to the list</div>
          </div>
        </aside>
      </div>
    </div>
  )
}
