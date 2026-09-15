import React, { useEffect, useMemo, useState } from 'react'
import OpportunityCard from '../../components/OpportunityCard'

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

export default function Opportunities(){
  const [opportunities, setOpportunities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sort, setSort] = useState('Best Match')

  useEffect(()=>{
    let active = true

    async function loadOpportunities(){
      const token = localStorage.getItem('token')
      if(!token){
        if(active){
          setError('Please log in to view your opportunities.')
          setLoading(false)
        }
        return
      }

      try {
        const res = await fetch('http://localhost:5000/api/opportunities', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        })

        const data = await res.json().catch(() => [])

        if(!active) return

        if(!res.ok) {
          setError(data?.message || 'Unable to load opportunities.')
          setOpportunities([])
          return
        }

        setOpportunities(Array.isArray(data) ? data : [])
        setError('')
      } catch (err) {
        if(active){
          setError('Something went wrong while loading opportunities.')
          setOpportunities([])
        }
      } finally {
        if(active){
          setLoading(false)
        }
      }
    }

    loadOpportunities()
    return ()=>{ active = false }
  }, [])

  const types = useMemo(()=>['All', ...new Set(opportunities.map(o => o.type).filter(Boolean))], [opportunities])
  const priorities = ['All','High','Medium','Low']
  const statuses = ['All','New','Saved','Applied']

  const filtered = useMemo(()=>{
    let list = opportunities.filter(o => {
      const title = (o.title || '').toLowerCase()
      const organization = (o.organization || '').toLowerCase()
      const queryText = query.toLowerCase()
      return title.includes(queryText) || organization.includes(queryText)
    })

    if(typeFilter !== 'All') list = list.filter(item => (item.type || 'Other') === typeFilter)
    if(priorityFilter !== 'All') list = list.filter(item => getPriorityLabel(item) === priorityFilter)
    if(statusFilter !== 'All') {
      list = list.filter(item => {
        const status = String(item.status || '').toLowerCase()
        return status === statusFilter.toLowerCase()
      })
    }

    if(sort === 'Best Match') list = [...list].sort((a,b) => Number(b.matchScore ?? b.matchPercentage ?? 0) - Number(a.matchScore ?? a.matchPercentage ?? 0))
    if(sort === 'Deadline') list = [...list].sort((a,b) => new Date(a.deadline || '9999-12-31') - new Date(b.deadline || '9999-12-31'))
    if(sort === 'Priority') list = [...list].sort((a,b) => {
      const order = { High: 0, Medium: 1, Low: 2 }
      return order[getPriorityLabel(a)] - order[getPriorityLabel(b)]
    })

    return list
  }, [opportunities, query, typeFilter, priorityFilter, statusFilter, sort])

  return (
    <div className="opportunities-page">
      <h1>My Opportunities</h1>
      <p className="muted">All the opportunities you've collected, organized in one place.</p>

      {error && !loading && <div className="field-error" style={{ marginTop: '10px' }}>{error}</div>}

      <div className="ops-controls">
        <label className="ops-search"><span>⌕</span><input placeholder="Search by title or organization" value={query} onChange={e=>setQuery(e.target.value)} disabled={loading} /></label>
        <select value={typeFilter} onChange={e=>setTypeFilter(e.target.value)} disabled={loading}>
          {types.map(t=>(<option key={t} value={t}>{t}</option>))}
        </select>
        <select value={priorityFilter} onChange={e=>setPriorityFilter(e.target.value)} disabled={loading}>
          {priorities.map(p=>(<option key={p} value={p}>{p}</option>))}
        </select>
        <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} disabled={loading}>
          {statuses.map(s=>(<option key={s} value={s}>{s}</option>))}
        </select>
        <select value={sort} onChange={e=>setSort(e.target.value)} disabled={loading}>
          <option>Best Match</option>
          <option>Deadline</option>
          <option>Priority</option>
        </select>
      </div>

      {loading ? (
        <div className="field-error" style={{ marginTop: '10px' }}>Loading opportunities...</div>
      ) : filtered.length === 0 ? (
        <div className="field-error" style={{ marginTop: '10px' }}>No opportunities available yet.</div>
      ) : (
        <div className="ops-grid">
          {filtered.map(o => (<OpportunityCard key={o._id || o.id || `${o.title}-${o.organization}`} opp={o} />))}
        </div>
      )}
    </div>
  )
}
