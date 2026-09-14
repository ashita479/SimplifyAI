import React, { useMemo, useState } from 'react'
import opportunities from '../../data/opportunities'
import OpportunityCard from '../../components/OpportunityCard'

export default function Opportunities(){
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sort, setSort] = useState('Best Match')

  const types = ['All', 'Internship','Hackathon','Competition','Workshop']
  const priorities = ['All','High','Medium','Low']
  const statuses = ['All','New','Saved','Applied']

  const filtered = useMemo(()=>{
    let list = opportunities.filter(o=> (
      o.title.toLowerCase().includes(query.toLowerCase()) || o.organization.toLowerCase().includes(query.toLowerCase())
    ))
    if(typeFilter!=='All') list = list.filter(l=>l.type===typeFilter)
    if(priorityFilter!=='All') list = list.filter(l=>l.priority===priorityFilter)
    if(statusFilter!=='All') list = list.filter(l=>l.status===statusFilter)
    if(sort==='Best Match') list = list.sort((a,b)=>b.matchPercentage-a.matchPercentage)
    if(sort==='Deadline') list = list.sort((a,b)=>new Date(a.deadline)-new Date(b.deadline))
    if(sort==='Priority') list = list.sort((a,b)=> (a.priority===b.priority?0: a.priority==='High'? -1:1))
    return list
  },[query,typeFilter,priorityFilter,statusFilter,sort])

  return (
    <div className="opportunities-page">
      <h1>My Opportunities</h1>
      <p className="muted">All the opportunities you've collected, organized in one place.</p>

      <div className="ops-controls">
        <label className="ops-search"><span>⌕</span><input placeholder="Search by title or organization" value={query} onChange={e=>setQuery(e.target.value)} /></label>
        <select value={typeFilter} onChange={e=>setTypeFilter(e.target.value)}>
          {types.map(t=>(<option key={t} value={t}>{t}</option>))}
        </select>
        <select value={priorityFilter} onChange={e=>setPriorityFilter(e.target.value)}>
          {priorities.map(p=>(<option key={p} value={p}>{p}</option>))}
        </select>
        <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}>
          {statuses.map(s=>(<option key={s} value={s}>{s}</option>))}
        </select>
        <select value={sort} onChange={e=>setSort(e.target.value)}>
          <option>Best Match</option>
          <option>Deadline</option>
          <option>Priority</option>
        </select>
      </div>

      <div className="ops-grid">
        {filtered.map(o=> (<OpportunityCard key={o.id} opp={o} />))}
      </div>
    </div>
  )
}
