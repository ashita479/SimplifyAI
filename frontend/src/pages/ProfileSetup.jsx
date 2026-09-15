import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Stepper from '../components/Stepper'
import BrandLogo from '../components/BrandLogo'
import Chip from '../components/Chip'

const YEARS = ['1st Year','2nd Year','3rd Year','4th Year']
const BRANCHES = ['Computer Engineering','Information Technology','Electronics','Mechanical','Civil','Other']

const SKILLS = ['Java','C++','Python','JavaScript','React','React Native','Node.js','MongoDB','SQL','HTML/CSS']
const INTERESTS = ['Artificial Intelligence','Web Development','App Development','Data Science','Cybersecurity','Cloud','Software Development']

const ROLES = ['Software Engineer','AI/ML Engineer','Web Developer','Mobile Developer','Data Analyst','Frontend Developer','Backend Developer']
const OPPORTUNITIES = ['Internships','Hackathons','Competitions','Scholarships','Workshops']

export default function ProfileSetup(){
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [data, setData] = useState({
    fullName: '', year: '', branch: '', skills: [], interests: [], roles: [], opportunities: []
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let active = true

    async function loadProfile(){
      const token = localStorage.getItem('token')
      if(!token){
        if(active) setLoading(false)
        return
      }

      try {
        const res = await fetch('http://localhost:5000/api/profile', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if(!active) return

        if(res.ok){
          const profile = await res.json().catch(() => null)
          if(profile){
            setData(prev => ({
              ...prev,
              year: profile.year || '',
              branch: profile.branch || '',
              skills: Array.isArray(profile.skills) ? profile.skills : [],
              interests: Array.isArray(profile.interests) ? profile.interests : [],
              roles: Array.isArray(profile.targetRoles) ? profile.targetRoles : [],
            }))
          }
        }
      } catch (err) {
        // ignore missing/no profile and keep existing form flow
      } finally {
        if(active) setLoading(false)
      }
    }

    const savedUser = localStorage.getItem('user')
    if(savedUser){
      try {
        const parsed = JSON.parse(savedUser)
        if(parsed && parsed.name){
          setData(prev => ({ ...prev, fullName: parsed.name }))
        }
      } catch (err) {
        // ignore malformed user data
      }
    }

    loadProfile()
    return () => { active = false }
  }, [])

  function updateField(key, value){
    setData(prev=>({ ...prev, [key]: value }))
  }

  function toggleArray(key, value){
    setData(prev=>{
      const set = new Set(prev[key])
      if(set.has(value)) set.delete(value)
      else set.add(value)
      return { ...prev, [key]: Array.from(set) }
    })
  }

  function validateStep(){
    const e = {}
    if(step===0){
      if(!data.fullName) e.fullName = 'Full name is required.'
      if(!data.year) e.year = 'Year is required.'
      if(!data.branch) e.branch = 'Branch is required.'
    }
    if(step===1){
      if(!data.skills.length) e.skills = 'Select at least one skill.'
      if(!data.interests.length) e.interests = 'Select at least one interest.'
    }
    if(step===2){
      if(!data.roles.length) e.roles = 'Select at least one target role.'
      if(!data.opportunities.length) e.opportunities = 'Select at least one opportunity type.'
    }
    setErrors(e)
    return Object.keys(e).length===0
  }

  function next(){
    if(validateStep()) setStep(s=>Math.min(s+1,2))
  }
  function back(){
    setErrors({})
    setStep(s=>Math.max(s-1,0))
  }

  async function finish(){
    if(!validateStep()) return

    const token = localStorage.getItem('token')
    if(!token){
      setErrors({ submit: 'Please log in again.' })
      return
    }

    setSaving(true)
    setErrors({})

    try {
      const payload = {
        year: data.year,
        branch: data.branch,
        skills: data.skills,
        interests: data.interests,
        targetRoles: data.roles,
      }

      const res = await fetch('http://localhost:5000/api/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })

      const result = await res.json().catch(() => ({}))

      if(!res.ok){
        setErrors({ submit: result?.message || 'Unable to save your profile right now.' })
        return
      }

      navigate('/app/dashboard')
    } catch (err) {
      setErrors({ submit: 'Something went wrong while saving your profile.' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="profile-setup-page">
      <aside className="setup-sidebar">
        <div className="setup-brand"><BrandLogo /><span>Opportunities</span></div>
        <Stepper current={step} />
        <p className="setup-sidebar-note">A few details now help us find opportunities that fit you better.</p>
      </aside>

      <main className="setup-main">
        <div className="setup-progress"><span>Step {step + 1} of 3</span><div><i style={{width: `${((step + 1) / 3) * 100}%`}} /></div></div>
        <div className="profile-card">

        <div className="profile-body">
          {step===0 && (
            <div className="setup-step-content">
              <h2>Tell us about yourself</h2>
              <p className="muted">This helps us personalize your recommendations.</p>

              <label className="setup-full-name">
                Full Name
                <input value={data.fullName} onChange={e=>updateField('fullName', e.target.value)} placeholder="Your full name" />
                {errors.fullName && <div className="field-error">{errors.fullName}</div>}
              </label>

              <div className="setup-field-row"><label>
                Year of Study
                <select value={data.year} onChange={e=>updateField('year', e.target.value)}>
                  <option value="">Select year</option>
                  {YEARS.map(y=> <option key={y} value={y}>{y}</option>)}
                </select>
                {errors.year && <div className="field-error">{errors.year}</div>}
              </label>

              <label>
                Branch
                <select value={data.branch} onChange={e=>updateField('branch', e.target.value)}>
                  <option value="">Select branch</option>
                  {BRANCHES.map(b=> <option key={b} value={b}>{b}</option>)}
                </select>
                {errors.branch && <div className="field-error">{errors.branch}</div>}
              </label></div>

              <div className="profile-actions">
                <div />
                <button className="btn primary" onClick={next}>Continue →</button>
              </div>
            </div>
          )}

          {step===1 && (
            <div className="setup-step-content">
              <h2>What are you interested in?</h2>
              <p className="muted">Choose the skills and areas you want to explore.</p>

              <div className="chip-section">
                <h4>Skills <small>Select multiple</small></h4>
                <div className="chips">
                  {SKILLS.map(s=> (
                    <Chip key={s} label={s} selected={data.skills.includes(s)} onToggle={()=>toggleArray('skills', s)} />
                  ))}
                </div>
                {errors.skills && <div className="field-error">{errors.skills}</div>}
              </div>

              <div className="chip-section">
                <h4>Interests <small>Select multiple</small></h4>
                <div className="chips">
                  {INTERESTS.map(i=> (
                    <Chip key={i} label={i} selected={data.interests.includes(i)} onToggle={()=>toggleArray('interests', i)} />
                  ))}
                </div>
                {errors.interests && <div className="field-error">{errors.interests}</div>}
              </div>

              <div className="profile-actions">
                <button className="btn" onClick={back}>← Back</button>
                <button className="btn primary" onClick={next}>Continue →</button>
              </div>
            </div>
          )}

          {step===2 && (
            <div className="setup-step-content">
              <h2>What are you looking for?</h2>
              <p className="muted">Tell us what roles and opportunity types you want to pursue.</p>

              <div className="chip-section">
                <h4>Target roles <small>Select multiple</small></h4>
                <div className="chips">
                  {ROLES.map(r=> (
                    <Chip key={r} label={r} selected={data.roles.includes(r)} onToggle={()=>toggleArray('roles', r)} />
                  ))}
                </div>
                {errors.roles && <div className="field-error">{errors.roles}</div>}
              </div>

              <div className="chip-section">
                <h4>Opportunity types <small>Select multiple</small></h4>
                <div className="chips">
                  {OPPORTUNITIES.map(o=> (
                    <Chip key={o} label={o} selected={data.opportunities.includes(o)} onToggle={()=>toggleArray('opportunities', o)} />
                  ))}
                </div>
                {errors.opportunities && <div className="field-error">{errors.opportunities}</div>}
              </div>

              {errors.submit && <div className="field-error">{errors.submit}</div>}

              <div className="profile-actions">
                <button className="btn" onClick={back}>← Back</button>
                <button className="btn primary" onClick={finish} disabled={saving}>
                  {saving ? 'Saving...' : 'Finish Setup →'}
                </button>
              </div>
            </div>
          )}
        </div>
        </div>
      </main>
    </div>
  )
}
