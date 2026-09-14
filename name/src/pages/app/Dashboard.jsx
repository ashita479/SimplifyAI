import React from 'react'
import opportunities from '../../data/opportunities'
import StatCard from '../../components/StatCard'

function computeSummary(data){
  const total = data.length
  const high = data.filter(d=>d.matchPercentage>=80).length
  const applied = data.filter(d=>d.status==='Applied').length
  const upcoming = data.filter(d=> new Date(d.deadline) >= new Date()).length
  return {total, high, applied, upcoming}
}

export default function Dashboard(){
  const data = opportunities
  const summary = computeSummary(data)

  const upcoming = [...data].sort((a,b)=>new Date(a.deadline)-new Date(b.deadline)).slice(0,4)
  const priorities = [...data].sort((a,b)=>b.matchPercentage-a.matchPercentage).slice(0,4)
  const categoryData = [{name:'Internships', value:6, tone:'blue'}, {name:'Hackathons', value:4, tone:'green'}, {name:'Competitions', value:2, tone:'orange'}, {name:'Scholarships', value:1, tone:'purple'}]
  const displayDate = date => new Date(`${date}T12:00:00`).toLocaleDateString('en-US',{month:'short',day:'2-digit'})

  return (
    <div>
      <h1>Good morning, Ashita 👋</h1>
      <p className="muted dashboard-subtitle">Here’s your opportunity overview.</p>

      <div className="stat-grid">
        <StatCard title="Total Opportunities" value={13} tone="blue" icon="✿" />
        <StatCard title="Strong Matches" value={8} tone="green" icon="♥" />
        <StatCard title="Due Soon" value={4} tone="orange" icon="✦" />
      </div>

      <div className="dashboard-grid">
        <div className="panel match-panel">
          <h3>Match Distribution</h3>
          <div className="match-content">
            <div className="donut"><div><strong>87%</strong><span>Avg. Match</span></div></div>
            <div className="match-legend">
              <p><i className="excellent"/>Excellent (80-100%) <b>4</b></p>
              <p><i className="good"/>Good (70-80%) <b>6</b></p>
              <p><i className="low"/>Low (50-69%) <b>3</b></p>
              <p><i className="poor"/>Poor (&lt;50%) <b>0</b></p>
            </div>
          </div>
        </div>
        <div className="panel categories-panel">
          <h3>Opportunities by Category</h3>
          <div className="category-bars">{categoryData.map(item=><div className="bar-group" key={item.name}><b>{item.value}</b><div className={`bar ${item.tone}`} style={{height:`${item.value * 24}px`}}/><span>{item.name}</span></div>)}</div>
        </div>
      </div>

      <div className="dashboard-grid lower-grid">
        <div className="panel priorities-panel"><h3>Top Priorities</h3>{priorities.map((item,index)=><div className="priority-row" key={item.id}><span className={`priority-number p${index+1}`}>{index+1}</span><div><b>{item.title.replace(' Internship','')}</b><small>{item.type} &nbsp;•&nbsp; {displayDate(item.deadline)}</small></div><em>{item.matchPercentage}%</em></div>)}</div>
        <div className="panel deadlines-panel"><h3>Upcoming Deadlines</h3>{upcoming.map((item,index)=><div className="dashboard-deadline" key={item.id}><b>{displayDate(item.deadline)}</b><span>{item.title.replace(' Internship','')}</span><em className={index === 0 ? 'urgent':''}>{index === 0 ? '7 days left' : `${12 + index * 5} days left`}</em></div>)}<button className="assistant-cta">✦ &nbsp; Ask AI Assistant <span>››</span></button></div>
      </div>
    </div>
  )
}
