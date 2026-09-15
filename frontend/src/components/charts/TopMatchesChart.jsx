import React from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LabelList } from 'recharts'

export default function TopMatchesChart({data}){
  return (
    <div className="chart-card">
      <h4>Top Opportunities for You</h4>
      <div style={{width: '100%', height: 200}}>
        <ResponsiveContainer>
          <BarChart layout="vertical" data={data} margin={{left:20}}>
            <XAxis type="number" domain={[0,100]} hide />
            <YAxis dataKey="title" type="category" width={160} />
            <Tooltip />
            <Bar dataKey="match" fill="#4f46e5">
              <LabelList dataKey="match" position="right" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
