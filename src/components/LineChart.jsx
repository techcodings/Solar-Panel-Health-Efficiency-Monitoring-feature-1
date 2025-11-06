import React from 'react'
import { LineChart as LC, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

export default function LineChart({data, series}){
  return <div className="card" style={{height:300}}>
    <ResponsiveContainer width="100%" height="100%">
      <LC data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="x" />
        <YAxis />
        <Tooltip />
        <Legend />
        {series.map(s => <Line key={s.dataKey} type="monotone" dataKey={s.dataKey} dot={false} />)}
      </LC>
    </ResponsiveContainer>
  </div>
}
