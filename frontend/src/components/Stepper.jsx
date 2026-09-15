import React from 'react'

export default function Stepper({ current=0 }){
  const steps = ['Basic info','Skills & interests','Goals']
  return (
    <div className="stepper">
      {steps.map((s,i)=> (
        <div key={s} className={`step${i===current? ' active':''}`}>
          <div className="circle">{i+1}</div>
          <div className="step-label">{s}</div>
        </div>
      ))}
    </div>
  )
}
