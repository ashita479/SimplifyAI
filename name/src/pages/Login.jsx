import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthVisual from '../components/AuthVisual'
import BrandLogo from '../components/BrandLogo'

export default function Login(){
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [errors, setErrors] = useState({})

  function validate(){
    const e = {}
    if(!email) e.email = 'Email is required.'
    else if(!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) e.email = 'Enter a valid email.'
    if(!password) e.password = 'Password is required.'
    return e
  }

  function onSubmit(ev){
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if(Object.keys(e).length === 0){
      // No real auth — navigate to dashboard
      navigate('/app/dashboard')
    }
  }

  return (
    <div className="container auth-page">
      <div className="auth-card">
        <div className="auth-inner">
        <div className="auth-head">
          <BrandLogo className="logo" />
          <div>
            <h2>Welcome back</h2>
            <p className="muted">Continue to organize and discover opportunities that matter to you.</p>
          </div>
        </div>

        <form className="auth-form" onSubmit={onSubmit} noValidate>
          <label>
            Email
            <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="you@school.edu" />
            {errors.email && <div className="field-error">{errors.email}</div>}
          </label>

          <label>
            Password
            <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="••••••••" />
            {errors.password && <div className="field-error">{errors.password}</div>}
          </label>

          <div className="auth-row">
            <label className="checkbox">
              <input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)} /> Remember me
            </label>
            <a className="muted link-small">Forgot password?</a>
          </div>

          <button className="btn primary" type="submit">Login</button>
        </form>

        <div className="auth-foot muted">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </div>
        </div>

      </div>

      <div className="auth-side">
        <AuthVisual />
      </div>
    </div>
  )
}
