import React from 'react'

export default function ProfileVisual({ data }){
  return (
    <div className="profile-visual">
      <h4>Your profile helps us</h4>
      <p className="muted">We use your info to match opportunities by relevance and deadlines.</p>

      <div className="pv-cards">
        <div className="pv-card">
          <div className="pv-title">Frontend Intern</div>
          <div className="pv-meta">Match 92% • Deadline May 10</div>
        </div>
        <div className="pv-card small">
          <div className="pv-title">AI Challenge</div>
          <div className="pv-meta">Match 78% • Deadline Apr 28</div>
        </div>
      </div>

      <div className="pv-summary">
        <div><strong>{data.skills.length || 0}</strong> skills selected</div>
        <div><strong>{data.interests.length || 0}</strong> interests</div>
      </div>
    </div>
  )
}
