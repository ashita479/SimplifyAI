import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Processing(){
  const [progress, setProgress] = useState(6)
  const [stepStates, setStepStates] = useState([true,true,true,false,false])
  const navigate = useNavigate()

  useEffect(()=>{
    // simulate progress over ~2.5 seconds
    const steps = [500, 800, 1100, 1500, 2200]
    const timers = []
    steps.forEach((t,i)=>{
      timers.push(setTimeout(()=>{
        setStepStates(s=>{
          const copy = [...s]
          copy[i] = true
          return copy
        })
        setProgress(p=>Math.min(100, p + 20))
      }, t))
    })

    // final navigation after ~2.6s
    const finish = setTimeout(()=>{
      navigate('/app/opportunities')
    }, 2600)

    return ()=>{ timers.forEach(clearTimeout); clearTimeout(finish) }
  },[navigate])

  const steps = ['Reading opportunities','Identifying deadlines','Checking eligibility','Matching with your profile','Creating priorities']

  return (
    <div className="processing-page">
      <div className="processing-card">
        <div className="processing-visual">
          <div className="robot"><span>● ●</span></div>
          <div className="pv-steps">
            {steps.map((s,i)=> (
              <div key={s} className={`pv-step ${stepStates[i]? 'done': i===3? 'active':''}`}>
                <div className="pv-mark">{stepStates[i]? '✓': i===3? '⟳':'○'}</div>
                <div className="pv-text">{stepStates[i]? s : s}</div>
              </div>
            ))}
          </div>
        </div>

        <h2>Analyzing your information...</h2>

        <div className="processing-meta">
          <div className="progress-bar">
            <div className="progress-fill" style={{width: `${progress}%`}} />
          </div>
          <div className="meta-line">Organizing 17 opportunities...</div>
        </div>
      </div>
    </div>
  )
}
