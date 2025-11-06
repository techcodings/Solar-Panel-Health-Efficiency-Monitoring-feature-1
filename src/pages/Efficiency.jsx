import React from 'react'
import { efficiencyHeatmap } from '../api'
import DataTable from '../components/DataTable'

export default function Efficiency(){
  const [power,setPower] = React.useState('1200,1400,900,1600,1800')
  const [ghi,setGhi] = React.useState('800,900,600,950,1000')
  const [area,setArea] = React.useState(100)
  const [mean,setMean] = React.useState(null)
  const [effRows,setEffRows] = React.useState([])
  const run = ()=>{
    const parse = s => s.split(',').map(x=>parseFloat(x.trim())).filter(x=>!Number.isNaN(x))
    efficiencyHeatmap(parse(power), parse(ghi), Number(area)).then(r=>{
      setMean(r.data.mean_eff)
      // If you later return GeoJSON, map that here.
      setEffRows((parse(power)).map((_,i)=>({idx:i,eff:'(see CSV)'})))
    }).catch(console.error)
  }
  return <>
    <div className="card">
      <div className="grid cols-3">
        <div><label> Power (W) <input className="input" value={power} onChange={e=>setPower(e.target.value)}/></label></div>
        <div><label> GHI (W/m2) <input className="input" value={ghi} onChange={e=>setGhi(e.target.value)}/></label></div>
        <div><label> Area (m²) <input className="input" value={area} onChange={e=>setArea(e.target.value)}/></label></div>
      </div>
      <div style={{marginTop:12}}><button className="btn" onClick={run}>Compute Efficiency</button></div>
      {mean!==null && <div className="badge" style={{marginTop:12}}>Mean Efficiency: {(mean*100).toFixed(2)}%</div>}
    </div>
    <DataTable rows={effRows} columns={[{key:'idx',label:'#'},{key:'eff',label:'efficiency'}]} />
  </>
}
