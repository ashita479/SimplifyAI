import React from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const COLORS = ['#10b981','#f59e0b','#ef4444']

export default function MatchChart({data}){
  return (
    <div className="chart-card">
      <h4>Opportunity Match</h4>
      <div style={{width: '100%', height: 200}}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} label />
            {data.map((entry, idx)=>(<Cell key={idx} fill={COLORS[idx % COLORS.length]} />))}
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
