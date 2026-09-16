import React, { useEffect, useState } from 'react'
import StatCard from '../../components/StatCard'
import { apiFetch, API_BASE } from '../../lib/api'

function displayDate(dateValue){
  if(!dateValue) return 'No deadline'
  const date = new Date(dateValue)
  if(Number.isNaN(date.getTime())) return 'No deadline'
  return date.toLocaleDateString('en-US',{month:'short',day:'2-digit'})
}

function getGreetingName(profile){
  if (profile && profile.user && profile.user.name) return profile.user.name.split(' ')[0]
  try {
    const savedUser = JSON.parse(localStorage.getItem('user') || '{}')
    if (savedUser && savedUser.name) return savedUser.name.split(' ')[0]
  } catch (err) {
    // ignore malformed local user data
  }
  return 'there'
}

function getFutureDeadlineCount(items){
  return items.filter(item => {
    if(!item.deadline) return false
    const date = new Date(item.deadline)
    return !Number.isNaN(date.getTime()) && date >= new Date()
  }).length
}

function getOpportunityPriorityValue(item){
  const value = String(item?.priority || '').trim().toLowerCase()
  if(value === 'high') return 'High'
  if(value === 'medium') return 'Medium'
  if(value === 'low') return 'Low'
  const score = Number(item?.matchScore ?? item?.matchPercentage)
  if(Number.isFinite(score)) {
    if(score >= 80) return 'High'
    if(score >= 60) return 'Medium'
    return 'Low'
  }
  return 'Low'
}

export default function Dashboard(){
  const [opportunities, setOpportunities] = useState([])
  const [tasks, setTasks] = useState([])
  const [applications, setApplications] = useState([])
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(()=>{
    let active = true

    async function loadDashboardData(){
      const token = localStorage.getItem('token')
      if(!token){
        if(active){
          setError('Please log in to view your dashboard.')
          setLoading(false)
        }
        return
      }

      try {
        const [oppList, taskList, appList, profileData] = await Promise.all([
          apiFetch(`${API_BASE}/opportunities`),
          apiFetch(`${API_BASE}/tasks`),
          apiFetch(`${API_BASE}/applications`),
          apiFetch(`${API_BASE}/profile`),
        ])

        if(active){
          setOpportunities(Array.isArray(oppList) ? oppList : [])
          setTasks(Array.isArray(taskList) ? taskList : [])
          setApplications(Array.isArray(appList) ? appList : [])
          setProfile(profileData || null)
          setError('')
        }
      } catch (err) {
        if(active){
          setError('Something went wrong while loading your dashboard.')
        }
      } finally {
        if(active){
          setLoading(false)
        }
      }
    }

    loadDashboardData()
    return ()=>{ active = false }
  }, [])

  const summary = {
    total: opportunities.length,
    strong: opportunities.filter(item => Number(item?.matchScore ?? item?.matchPercentage) >= 80 || getOpportunityPriorityValue(item) === 'High').length,
    dueSoon: getFutureDeadlineCount(opportunities),
    high: opportunities.filter(item => getOpportunityPriorityValue(item) === 'High').length,
    medium: opportunities.filter(item => getOpportunityPriorityValue(item) === 'Medium').length,
    low: opportunities.filter(item => getOpportunityPriorityValue(item) === 'Low').length,
    tasksOpen: tasks.filter(item => !item.completed).length,
    tasksDone: tasks.filter(item => item.completed).length,
    applicationsApplied: applications.filter(item => String(item.status || '').toLowerCase() === 'applied').length,
    applicationsSaved: applications.filter(item => String(item.status || '').toLowerCase() === 'saved').length,
  }

  const upcoming = [...opportunities]
    .filter(item => item.deadline)
    .sort((a,b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0,4)

  const priorities = [...opportunities]
    .sort((a,b) => (Number(b.matchScore ?? b.matchPercentage ?? 0) - Number(a.matchScore ?? a.matchPercentage ?? 0)))
    .slice(0,4)

  const categoryCounts = opportunities.reduce((acc, item) => {
    const key = item.type || 'Other'
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {})

  const categoryData = Object.entries(categoryCounts).slice(0,4).map(([name, value], idx) => {
    const tones = ['blue', 'green', 'orange', 'purple']
    return { name, value, tone: tones[idx % tones.length] }
  })

  const matchBuckets = {
    excellent: opportunities.filter(item => Number(item.matchScore ?? item.matchPercentage ?? 0) >= 80).length,
    good: opportunities.filter(item => {
      const score = Number(item.matchScore ?? item.matchPercentage ?? 0)
      return score >= 60 && score < 80
    }).length,
    low: opportunities.filter(item => {
      const score = Number(item.matchScore ?? item.matchPercentage ?? 0)
      return score >= 40 && score < 60
    }).length,
    poor: opportunities.filter(item => {
      const score = Number(item.matchScore ?? item.matchPercentage ?? 0)
      return score < 40 && Number.isFinite(score)
    }).length,
  }

  const avgMatch = opportunities.length ? Math.round(opportunities.reduce((total, item) => total + Number(item.matchScore ?? item.matchPercentage ?? 0), 0) / opportunities.length) : 0

  const subtitle = loading
    ? 'Loading your dashboard data...'
    : error
      ? 'Some dashboard data could not be loaded.'
      : `Here’s your opportunity overview. ${summary.tasksOpen} active tasks and ${summary.applicationsApplied} applied applications.`

  return (
    <div>
      <h1>{loading ? 'Loading dashboard...' : `Good morning, ${getGreetingName(profile)} 👋`}</h1>
      <p className="muted dashboard-subtitle">{subtitle}</p>

      {error && !loading && <div className="field-error" style={{ marginTop: '10px' }}>{error}</div>}

      <div className="stat-grid">
        <StatCard title="Total Opportunities" value={loading ? '...' : summary.total} tone="blue" icon="✿" />
        <StatCard title="Strong Matches" value={loading ? '...' : summary.strong} tone="green" icon="♥" />
        <StatCard title="Due Soon" value={loading ? '...' : summary.dueSoon} tone="orange" icon="✦" />
      </div>

      <div className="dashboard-grid">
        <div className="panel match-panel">
          <h3>Match Distribution</h3>
          {!loading && opportunities.length === 0 ? (
            <div className="match-content" style={{justifyContent:'center', color:'#607099'}}>
              No opportunity match data yet.
            </div>
          ) : (
            <div className="match-content">
              <div className="donut"><div><strong>{loading ? '...' : `${avgMatch}%`}</strong><span>Avg. Match</span></div></div>
              <div className="match-legend">
                <p><i className="excellent"/>Excellent (80-100%) <b>{loading ? '...' : matchBuckets.excellent}</b></p>
                <p><i className="good"/>Good (60-79%) <b>{loading ? '...' : matchBuckets.good}</b></p>
                <p><i className="low"/>Low (40-59%) <b>{loading ? '...' : matchBuckets.low}</b></p>
                <p><i className="poor"/>Poor (&lt;40%) <b>{loading ? '...' : matchBuckets.poor}</b></p>
              </div>
            </div>
          )}
        </div>
        <div className="panel categories-panel">
          <h3>Opportunities by Category</h3>
          {!loading && categoryData.length === 0 ? (
            <div className="category-bars" style={{ alignItems: 'center', justifyContent: 'center', color: '#607099' }}>
              No categories yet.
            </div>
          ) : (
            <div className="category-bars">{categoryData.map(item => <div className="bar-group" key={item.name}><b>{item.value}</b><div className={`bar ${item.tone}`} style={{ height: `${Math.max(18, item.value * 24)}px` }} /><span>{item.name}</span></div>)}</div>
          )}
        </div>
      </div>

      <div className="dashboard-grid lower-grid">
        <div className="panel priorities-panel">
          <h3>Top Priorities</h3>
          {loading ? (
            <div className="priority-row"><div><b>Loading priorities...</b></div></div>
          ) : priorities.length === 0 ? (
            <div className="priority-row"><div><b>No priorities available</b><small>New opportunities will appear here.</small></div></div>
          ) : priorities.map((item, index) => (
            <div className="priority-row" key={item._id || item.id || `${item.title}-${index}`}>
              <span className={`priority-number p${index + 1}`}>{index + 1}</span>
              <div>
                <b>{item.title || 'Opportunity'}</b>
                <small>{item.type || 'Opportunity'} &nbsp;•&nbsp; {displayDate(item.deadline)}</small>
              </div>
              <em>{Math.round(Number(item.matchScore ?? item.matchPercentage ?? 0))}%</em>
            </div>
          ))}
        </div>

        <div className="panel deadlines-panel">
          <h3>Upcoming Deadlines</h3>
          {loading ? (
            <div className="dashboard-deadline"><b>...</b><span>Loading</span></div>
          ) : upcoming.length === 0 ? (
            <div className="dashboard-deadline"><b>—</b><span>No upcoming deadlines</span></div>
          ) : upcoming.map((item, index) => (
            <div className="dashboard-deadline" key={item._id || item.id || `${item.title}-${index}`}>
              <b>{displayDate(item.deadline)}</b>
              <span>{item.title || 'Opportunity'}</span>
              <em className={index === 0 ? 'urgent' : ''}>{index === 0 ? 'Soon' : 'Upcoming'}</em>
            </div>
          ))}
          <button className="assistant-cta">✦ &nbsp; Ask AI Assistant <span>››</span></button>
        </div>
      </div>
    </div>
  )
}
