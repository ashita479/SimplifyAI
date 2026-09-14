import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function OpportunityCard({opp}){
  const nav = useNavigate()
  const logos = {
    Google: 'G', AWS: 'aws', Microsoft: '▦', 'JPMorgan Chase': 'JPM', 'Major League Hacking': 'MLH',
    'Govt. of India': '♧', 'University CS Club': '◆', 'Girls Who Code': '♙'
  }
  return (
    <div className="opp-card">
      <div className="opp-brandmark">{logos[opp.organization] || opp.organization.slice(0,2)}</div>
      <div className="opp-card-body">
        <div className="opp-main">
          <div className="opp-title">{opp.title}</div>
          <div className="opp-org">{opp.organization} <span>•</span> {opp.type}</div>
          <div className="opp-desc">{opp.description}</div>
          <div className="skill-list">{opp.skills.slice(0,3).map(skill => <span key={skill}>{skill}</span>)}</div>
        </div>
        <div className="opp-meta">
          <div className="match"><b>{opp.matchPercentage}%</b><small>Match</small></div>
          <div className={`priority ${opp.priority.toLowerCase()}`}><b>{opp.priority}</b><small>Priority</small></div>
          <div className="deadline"><span>□</span><div>Deadline:<b>{opp.deadline}</b></div></div>
          <button className="view-details" onClick={()=>nav(`/app/opportunities/${opp.id}`)}>View Details <span>→</span></button>
        </div>
      </div>
    </div>
  )
}
