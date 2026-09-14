import React from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function TypeChart({data}){
  return (
    <div className="chart-card">
      <h4>Opportunities by Type</h4>
      <div style={{width: '100%', height: 220}}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#6c63ff" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
