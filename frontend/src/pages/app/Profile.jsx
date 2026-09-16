import React, { useEffect, useState } from 'react'
import { apiFetch, API_BASE } from '../../lib/api'

const initial = {
  fullName: '',
  email: '',
  year: '',
  branch: '',
  skills: [],
  interests: [],
  roles: [],
  opportunityTypes: []
}

export default function Profile(){
  const [profile, setProfile] = useState(initial)
  const [editing, setEditing] = useState(false)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  function normalizeProfile(data) {
    const user = data?.user || {}
    return {
      fullName: user.name || localStorage.getItem('user') ? (() => {
        try {
          const savedUser = JSON.parse(localStorage.getItem('user') || '{}')
          return savedUser.name || ''
        } catch (err) {
          return ''
        }
      })() : '',
      email: user.email || '',
      year: data?.year || '',
      branch: data?.branch || '',
      skills: Array.isArray(data?.skills) ? data.skills : [],
      interests: Array.isArray(data?.interests) ? data.interests : [],
      roles: Array.isArray(data?.targetRoles) ? data.targetRoles : [],
      opportunityTypes: Array.isArray(data?.opportunityTypes) ? data.opportunityTypes : [],
    }
  }

  useEffect(() => {
    let active = true

    async function loadProfile() {
      const token = localStorage.getItem('token')
      if (!token) {
        if (active) {
          setLoading(false)
          setError('Please log in to view your profile.')
        }
        return
      }

      try {
        const data = await apiFetch(`${API_BASE}/profile`)

        if (!active) return

        setProfile(normalizeProfile(data))
        setError('')
      } catch (err) {
        if (active) {
          setError('Something went wrong while loading your profile.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadProfile()
    return () => { active = false }
  }, [])

  async function save(){
    const token = localStorage.getItem('token')
    if (!token) {
      setError('Please log in to save your profile.')
      return
    }

    try {
      const payload = {
        year: profile.year,
        branch: profile.branch,
        skills: profile.skills,
        interests: profile.interests,
        targetRoles: profile.roles,
      }

      const data = await apiFetch(`${API_BASE}/profile`, {
        method: 'POST',
        body: JSON.stringify(payload),
      })

      setProfile(normalizeProfile(data))
      setEditing(false)
      setMessage('Profile updated successfully.')
      setError('')
      setTimeout(() => setMessage(''), 2500)
    } catch (err) {
      setError('Something went wrong while saving your profile.')
    }
  }

  function removeBadge(key, value){ setProfile(p=>({ ...p, [key]: p[key].filter(item=>item!==value) })) }

  return (
    <div className="profile-page">
      <h1>Your Profile</h1>
      <p className="muted">Manage the information used to personalize your opportunities.</p>

      {error && !loading && <div className="field-error" style={{ marginTop: '10px' }}>{error}</div>}

      <div className="profile-hero-card"><div className="profile-avatar">{profile.fullName ? profile.fullName.slice(0,1).toUpperCase() : 'U'}</div><div><h2>{profile.fullName || 'Your profile'}</h2><p>{profile.year || 'Year not set'} <span>•</span> {profile.branch || 'Branch not set'}</p><p>{profile.email || 'No email added yet'}</p></div><button className="profile-edit" onClick={()=>setEditing(!editing)}>{editing ? 'Cancel editing' : 'Edit Profile'} <span>✎</span></button></div>

      <div className="profile-grid">
        <div className="profile-card personal-card">
          <div className="profile-card-title"><span>♙</span><h3>Personal Information</h3></div>
          {editing? (
            <div className="profile-fields">
              <label>Full Name<input value={profile.fullName} onChange={e=>setProfile({...profile, fullName: e.target.value})} /></label>
              <label>Email<input value={profile.email} onChange={e=>setProfile({...profile, email: e.target.value})} /></label>
              <label>Year<input value={profile.year} onChange={e=>setProfile({...profile, year: e.target.value})} /></label>
              <label>Branch<input value={profile.branch} onChange={e=>setProfile({...profile, branch: e.target.value})} /></label>
            </div>
          ): (<div className="profile-info-list"><div><span>Full name</span><b>{profile.fullName || 'Not set'}</b></div><div><span>Email</span><b>{profile.email || 'Not set'}</b></div><div><span>Academic year</span><b>{profile.year || 'Not set'}</b></div><div><span>Branch</span><b>{profile.branch || 'Not set'}</b></div>
            </div>
          )}

          <div className="profile-save">
            {editing && <button className="btn primary" onClick={save}>Save changes</button>}
            {message && <div className="save-message">✓ {message}</div>}
          </div>
        </div>

        <div className="profile-card preference-card">
          <div className="profile-card-title"><span>✦</span><h3>Your strengths</h3></div><p>Keep these up to date for better recommendations.</p><h4>Skills</h4>
          <div className="chips">
            {profile.skills.length ? profile.skills.map(s=>(<span key={s} className="chip selected">{s} <button className="x" onClick={()=>removeBadge('skills',s)}>×</button></span>)) : <span className="chip">No skills added yet</span>}
          </div>

          <h4>Interests</h4>
          <div className="chips">
            {profile.interests.length ? profile.interests.map(i=>(<span key={i} className="chip selected">{i} <button className="x" onClick={()=>removeBadge('interests',i)}>×</button></span>)) : <span className="chip">No interests added yet</span>}
          </div>
        </div>

        <div className="profile-card preference-card">
          <div className="profile-card-title"><span>◎</span><h3>Opportunity preferences</h3></div><p>Tell us what you’d like to see more of.</p><h4>Target roles</h4>
          <div className="chips">
            {profile.roles.length ? profile.roles.map(r=>(<span key={r} className="chip selected">{r} <button className="x" onClick={()=>removeBadge('roles',r)}>×</button></span>)) : <span className="chip">No target roles added yet</span>}
          </div>

          <h4>Opportunity types</h4>
          <div className="chips">
            {profile.opportunityTypes.length ? profile.opportunityTypes.map(o=>(<span key={o} className="chip selected">{o} <button className="x" onClick={()=>removeBadge('opportunityTypes',o)}>×</button></span>)) : <span className="chip">No opportunity types added yet</span>}
          </div>
        </div>
      </div>

      <div className="matching-note"><span>✦</span><div><h4>Your AI matching preferences</h4><p>We use your skills, interests, goals, and eligibility to surface the opportunities most relevant to you.</p></div><b>{profile.skills.length + profile.interests.length + profile.roles.length > 0 ? '92%' : '0%'}<small>profile complete</small></b></div>
    </div>
  )
}
