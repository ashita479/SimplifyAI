import React, { useState } from 'react'

const initial = {
  fullName: 'Ashita',
  email: 'ashita@student.edu',
  year: '2nd Year',
  branch: 'Computer Engineering',
  skills: ['JavaScript','React'],
  interests: ['Web Development','AI'],
  roles: ['Frontend Developer'],
  opportunityTypes: ['Internships','Hackathons']
}

export default function Profile(){
  const [profile, setProfile] = useState(initial)
  const [editing, setEditing] = useState(false)
  const [message, setMessage] = useState('')

  function save(){ setEditing(false); setMessage('Profile updated successfully.'); setTimeout(()=>setMessage(''),2500) }

  function removeBadge(key, value){ setProfile(p=>({ ...p, [key]: p[key].filter(item=>item!==value) })) }

  return (
    <div className="profile-page">
      <h1>Your Profile</h1>
      <p className="muted">Manage the information used to personalize your opportunities.</p>

      <div className="profile-hero-card"><div className="profile-avatar">A</div><div><h2>{profile.fullName}</h2><p>{profile.year} <span>•</span> {profile.branch}</p><p>{profile.email}</p></div><button className="profile-edit" onClick={()=>setEditing(!editing)}>{editing ? 'Cancel editing' : 'Edit Profile'} <span>✎</span></button></div>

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
          ): (<div className="profile-info-list"><div><span>Full name</span><b>{profile.fullName}</b></div><div><span>Email</span><b>{profile.email}</b></div><div><span>Academic year</span><b>{profile.year}</b></div><div><span>Branch</span><b>{profile.branch}</b></div>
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
            {profile.skills.map(s=>(<span key={s} className="chip selected">{s} <button className="x" onClick={()=>removeBadge('skills',s)}>×</button></span>))}
          </div>

          <h4>Interests</h4>
          <div className="chips">
            {profile.interests.map(i=>(<span key={i} className="chip selected">{i} <button className="x" onClick={()=>removeBadge('interests',i)}>×</button></span>))}
          </div>
        </div>

        <div className="profile-card preference-card">
          <div className="profile-card-title"><span>◎</span><h3>Opportunity preferences</h3></div><p>Tell us what you’d like to see more of.</p><h4>Target roles</h4>
          <div className="chips">
            {profile.roles.map(r=>(<span key={r} className="chip selected">{r} <button className="x" onClick={()=>removeBadge('roles',r)}>×</button></span>))}
          </div>

          <h4>Opportunity types</h4>
          <div className="chips">
            {profile.opportunityTypes.map(o=>(<span key={o} className="chip selected">{o} <button className="x" onClick={()=>removeBadge('opportunityTypes',o)}>×</button></span>))}
          </div>
        </div>
      </div>

      <div className="matching-note"><span>✦</span><div><h4>Your AI matching preferences</h4><p>We use your skills, interests, goals, and eligibility to surface the opportunities most relevant to you.</p></div><b>92%<small>profile complete</small></b></div>
    </div>
  )
}
