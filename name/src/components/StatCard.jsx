import React from 'react'

export default function StatCard({title, value, tone = 'blue', icon = '✦'}){
  return (
    <div className={`stat-card ${tone}`}>
      <div className="stat-icon">{icon}</div>
      <div><div className="stat-value">{value}</div><div className="stat-title">{title}</div></div>
    </div>
  )
}
