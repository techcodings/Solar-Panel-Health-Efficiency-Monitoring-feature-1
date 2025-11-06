import React from 'react'
export default function KpiCard({title,value,sub}){
  return <div className="card kpi">
    <div className="value">{value}</div>
    <div>
      <div>{title}</div>
      <div className="sub">{sub}</div>
    </div>
  </div>
}
