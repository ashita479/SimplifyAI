import React from 'react'
import { useNavigate } from 'react-router-dom'

function getPriorityLabel(opp){
  const value = String(opp?.priority || '').trim().toLowerCase()
  if(value === 'high' || value === 'medium' || value === 'low') return value.charAt(0).toUpperCase() + value.slice(1)
  const score = Number(opp?.matchScore ?? opp?.matchPercentage ?? 0)
  if(Number.isFinite(score)) {
    if(score >= 80) return 'High'
    if(score >= 60) return 'Medium'
    return 'Low'
  }
  return 'Low'
}

function formatDeadline(value){
  if(!value) return 'No deadline'
  const date = new Date(value)
  if(Number.isNaN(date.getTime())) return 'No deadline'
  return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
}

export default function OpportunityCard({opp}){
  const nav = useNavigate()
  const org = opp?.organization || 'Organization'
  const logoText = org.slice(0,2).toUpperCase()
  const matchScore = Number(opp?.matchScore ?? opp?.matchPercentage ?? 0)
  const priority = getPriorityLabel(opp)
  const skills = Array.isArray(opp?.skills) ? opp.skills : []
  const id = opp?._id || opp?.id

  const isValidDate = value => !!value && !Number.isNaN(new Date(value).getTime())

  return (
    <div className="opp-card">
      <div className="opp-brandmark">{logoText}</div>
      <div className="opp-card-body">
        <div className="opp-main">
          <div className="opp-title">{opp?.title || 'Untitled Opportunity'}</div>
          <div className="opp-org">{org} <span>•</span> {opp?.type || 'Opportunity'}</div>
          <div className="opp-desc">{opp?.description || opp?.matchReason || 'No description available.'}</div>
          {opp?.matchReason && opp?.description && (
            <div className="opp-desc" style={{ marginTop: '8px', color: '#5f7196' }}>Why it matches: {opp.matchReason}</div>
          )}
          {skills.length > 0 && (
            <div className="skill-list">{skills.slice(0,3).map(skill => <span key={`${id}-${skill}`}>{skill}</span>)}</div>
          )}
          {opp?.link && (
            <div style={{ marginTop: '10px' }}>
              <a href={opp.link} target="_blank" rel="noreferrer" style={{ fontSize: '12px', color: '#514ef1', textDecoration: 'underline' }}>Open opportunity link</a>
            </div>
          )}
        </div>
        <div className="opp-meta">
          <div className="match"><b>{Number.isFinite(matchScore) ? `${Math.round(matchScore)}%` : '0%'}</b><small>Match</small></div>
          <div className={`priority ${priority.toLowerCase()}`}><b>{priority}</b><small>Priority</small></div>
          <div className="deadline"><span>□</span><div>Deadline:<b>{isValidDate(opp?.deadline) ? formatDeadline(opp.deadline) : 'No deadline'}</b></div></div>
          <button className="view-details" onClick={()=>nav(`/app/opportunities/${id}`)}>View Details <span>→</span></button>
        </div>
      </div>
    </div>
  )
}
