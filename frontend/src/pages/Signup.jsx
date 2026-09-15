import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthVisual from '../components/AuthVisual'
import BrandLogo from '../components/BrandLogo'

export default function Signup(){
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  useEffect(()=>{
    // clear any previous errors when the page mounts
    setErrors({})
  }, [])

  function validate(){
    const e = {}
    if(!name) e.name = 'Full name required.'
    if(!email) e.email = 'Email is required.'
    else if(!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) e.email = 'Enter a valid email.'
    if(!password) e.password = 'Password is required.'
    if(password && password.length < 6) e.password = 'Password must be at least 6 characters.'
    if(password !== confirm) e.confirm = 'Passwords do not match.'
    return e
  }

  async function onSubmit(ev){
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if(Object.keys(e).length === 0){
      // clear previous form errors before sending request
      setErrors({})
      setIsLoading(true)
      try{
        const res = await fetch('http://localhost:5000/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password }),
        })

        const data = await res.json().catch(()=>({}))
        if(res.status === 201){
          // Signup succeeded — go to onboarding/profile setup
          navigate('/profile-setup')
          return
        }

        // Show server-side error
        setErrors(prev=>({ ...prev, form: data.message || 'Signup failed' }))
      }catch(err){
        setErrors(prev=>({ ...prev, form: 'Network error' }))
      }finally{
        setIsLoading(false)
      }
    }
  }

  return (
    <div className="container auth-page">
      <div className="auth-card">
        <div className="auth-inner">
        <div className="auth-head">
          <BrandLogo className="logo" />
          <div>
            <h2>Create your account</h2>
            <p className="muted">Start turning information overload into opportunities that matter.</p>
          </div>
        </div>

        <form className="auth-form" onSubmit={onSubmit} noValidate>
          <label>
            Full name
            <input value={name} onChange={e=>setName(e.target.value)} type="text" placeholder="Your name" />
            {errors.name && <div className="field-error">{errors.name}</div>}
          </label>

          <label>
            Email
            <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="you@school.edu" />
            {errors.email && <div className="field-error">{errors.email}</div>}
          </label>

          <label>
            Password
            <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Create a password" />
            {errors.password && <div className="field-error">{errors.password}</div>}
          </label>

          <label>
            Confirm password
            <input value={confirm} onChange={e=>setConfirm(e.target.value)} type="password" placeholder="Repeat password" />
            {errors.confirm && <div className="field-error">{errors.confirm}</div>}
          </label>

          {errors.form && <div className="field-error">{errors.form}</div>}
          <button className="btn primary" type="submit" disabled={isLoading}>{isLoading ? 'Creating...' : 'Create Account'}</button>
        </form>

        <div className="auth-foot muted">
          Already have an account? <Link to="/login">Login</Link>
        </div>
        </div>

      </div>

      <div className="auth-side">
        <AuthVisual />
      </div>
    </div>
  )
}
