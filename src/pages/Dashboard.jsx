import React from 'react'
import KpiCard from '../components/KpiCard'
import LineChart from '../components/LineChart'
import { health } from '../api'
export default function Dashboard(){
  const [ok,setOk] = React.useState(false)
  const chartData = Array.from({length:24},(_,i)=>({x:`${i}:00`, ghi: Math.max(0, 900*Math.sin(Math.PI*(i-6)/12)), power: Math.max(0, 16000*Math.sin(Math.PI*(i-6)/12)*0.18)}))
  React.useEffect(()=>{ health().then(()=>setOk(true)).catch(()=>setOk(false)) },[])
  return <>
    <div className="grid cols-3">
      <KpiCard title="API Status" value={ok?'Online':'Offline'} sub="FastAPI /health"/>
      <KpiCard title="Avg Eff (est.)" value="17.8%" sub="last 24h"/>
      <KpiCard title="Alerts (24h)" value="2" sub="high-temp, low-output"/>
    </div>
    <LineChart data={chartData} series={[{dataKey:'ghi', name:'GHI'},{dataKey:'power',name:'DC Power'}]}/>
  </>
}
