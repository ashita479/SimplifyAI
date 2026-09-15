import React, { useEffect, useMemo, useState } from 'react'

const API_BASE = 'http://localhost:5000/api'
const statusOptions = ['All', 'saved', 'applied', 'rejected', 'selected']

function formatDate(value){
  if(!value) return 'No deadline'
  const date = new Date(value)
  if(Number.isNaN(date.getTime())) return 'No deadline'
  return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
}

function capitalize(value){
  return String(value || '').charAt(0).toUpperCase() + String(value || '').slice(1)
}

function normalizeApplication(app){
  const opportunity = app?.opportunity || {}
  return {
    ...app,
    id: app?._id || app?.id,
    status: String(app?.status || 'saved').toLowerCase(),
    opportunity: {
      ...opportunity,
      title: opportunity.title || 'Opportunity',
      organization: opportunity.organization || 'Unknown organization',
      type: opportunity.type || 'Opportunity',
      deadline: opportunity.deadline || '',
    },
  }
}

export default function Applications(){
  const [applications, setApplications] = useState([])
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchWithAuth(url, options = {}){
    const token = localStorage.getItem('token')
    const headers = { ...(options.headers || {}) }

    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    const res = await fetch(url, { ...options, headers })
    const data = await res.json().catch(() => ({}))

    if (!res.ok) {
      throw new Error(data?.message || 'Request failed')
    }

    return data
  }

  useEffect(() => {
    let active = true

    async function loadApplications(){
      const token = localStorage.getItem('token')
      if (!token) {
        if (active) {
          setError('Please log in to view your applications.')
          setLoading(false)
        }
        return
      }

      try {
        const data = await fetchWithAuth(`${API_BASE}/applications`)
        if (active) {
          setApplications(Array.isArray(data) ? data.map(normalizeApplication) : [])
          setError('')
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load applications.')
          setApplications([])
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadApplications()
    return () => { active = false }
  }, [])

  const filtered = useMemo(() => {
    let list = applications.filter(app => {
      const title = (app.opportunity?.title || '').toLowerCase()
      const organization = (app.opportunity?.organization || '').toLowerCase()
      const lowerQuery = query.toLowerCase()
      return title.includes(lowerQuery) || organization.includes(lowerQuery)
    })

    if (statusFilter !== 'All') {
      list = list.filter(app => app.status === statusFilter)
    }

    return list
  }, [applications, query, statusFilter])

  async function updateStatus(appId, nextStatus) {
    try {
      const updated = await fetchWithAuth(`${API_BASE}/applications/${appId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      })

      setApplications(prev => prev.map(app => (app.id === appId ? normalizeApplication(updated) : app)))
      setError('')
    } catch (err) {
      setError(err.message || 'Unable to update application status.')
    }
  }

  const badgeStyle = (status) => {
    const map = {
      saved: { background: '#e9faf2', color: '#16a673' },
      applied: { background: '#eef2ff', color: '#4f46e5' },
      rejected: { background: '#fff1f2', color: '#e11d48' },
      selected: { background: '#fff7e5', color: '#d97706' },
    }

    return map[status] || { background: '#f3f4f6', color: '#475569' }
  }

  return (
    <div className="tasks-page">
      <h1>Applications</h1>
      <p className="muted">Track every opportunity you’ve saved, applied to, or advanced through.</p>

      {error && !loading && <div className="field-error" style={{ marginTop: '10px' }}>{error}</div>}

      <div className="ops-controls">
        <label className="ops-search">
          <span>⌕</span>
          <input
            placeholder="Search by opportunity or organization"
            value={query}
            onChange={e => setQuery(e.target.value)}
            disabled={loading}
          />
        </label>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} disabled={loading}>
          {statusOptions.map(status => (
            <option key={status} value={status}>{status === 'All' ? 'All statuses' : capitalize(status)}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="field-error" style={{ marginTop: '10px' }}>Loading applications...</div>
      ) : filtered.length === 0 ? (
        <div className="field-error" style={{ marginTop: '10px' }}>No applications available yet.</div>
      ) : (
        <div className="task-list" style={{ marginTop: 12 }}>
          {filtered.map(app => {
            const opportunity = app.opportunity || {}
            return (
              <div key={app.id} className="task-item">
                <div className="task-left">
                  <div>
                    <div className="task-title">{opportunity.title || 'Untitled opportunity'}</div>
                    <div className="task-related">
                      {opportunity.organization || 'Unknown organization'}
                      <span>•</span>
                      {opportunity.type || 'Opportunity'}
                      {opportunity.deadline ? <><span>•</span> Due {formatDate(opportunity.deadline)}</> : ''}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <select
                    value={app.status}
                    onChange={e => updateStatus(app.id, e.target.value)}
                    style={{
                      minWidth: '120px',
                      height: '36px',
                      borderRadius: '10px',
                      border: '1px solid #dfe7f5',
                      padding: '0 10px',
                      background: '#fff',
                      color: '#24406f',
                    }}
                  >
                    {['saved', 'applied', 'rejected', 'selected'].map(status => (
                      <option key={status} value={status}>{capitalize(status)}</option>
                    ))}
                  </select>
                  <span className="task-priority" style={badgeStyle(app.status)}>{capitalize(app.status)}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
